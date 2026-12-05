import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// The same limits the form sets with maxlength. Anyone can post here, so they are enforced again.
const LIMITS = { name: 130, email: 254, org: 180, notes: 1500 };
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const HIDDEN = /[\p{Cc}\p{Cf}\u2028\u2029]/u; // control and invisible characters

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const escapeHtml = (value: unknown) =>
  String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Returns the trimmed fields, or null when anything is missing, not text, or too long.
function readPayload(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const fields: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = (body as Record<string, unknown>)[key] ?? "";
    if (typeof value !== "string" || value.trim().length > max) return null;
    fields[key] = value.trim();
  }
  if (!fields.name || !fields.org || HIDDEN.test(fields.email) || !EMAIL.test(fields.email)) return null;
  fields.email = fields.email.toLowerCase();
  return fields;
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get authenticated user if available
    const authHeader = req.headers.get("authorization");
    let userId: string | null = null;
    
    if (authHeader) {
      const token = authHeader.replace("Bearer ", "");
      const { data: { user }, error: authError } = await supabase.auth.getUser(token);
      if (!authError && user) {
        userId = user.id;
      }
    }

    const raw = await req.text();
    if (raw.length > 8192) return json({ error: "Request too large" }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ error: "Invalid request" }, 400); }

    const payload = readPayload(body);
    if (!payload) return json({ error: "Missing or invalid fields: name, email, org" }, 400);

    // One request per address per hour, and a ceiling on the whole form, so it cannot be used to flood
    // the table or to send mail to someone repeatedly.
    const since = (minutes: number) => new Date(Date.now() - minutes * 60000).toISOString();
    // The ceiling is checked first, so at the ceiling every address gets the same answer.
    const { count: recent, error: countError } = await supabase.from("demo_requests").select("id", { count: "exact", head: true })
      .gte("created_at", since(10));
    const { data: repeat, error: repeatError } = await supabase.from("demo_requests").select("id")
      .eq("email", payload.email).gte("created_at", since(60)).limit(1);
    // A failed check stops the request rather than letting it through unchecked.
    if (countError || repeatError) {
      console.error("Limit check failed:", countError ?? repeatError);
      return json({ error: "Failed to submit demo request" }, 500);
    }
    if ((recent ?? 0) >= 20) return json({ error: "Too many requests. Please email us instead." }, 429);
    // The answer looks the same as a new request, so it does not reveal who has already written in.
    if (repeat?.length) return json({ ok: true, request_id: crypto.randomUUID() });

    // Insert demo request
    const { data: demoRequest, error: insertError } = await supabase
      .from("demo_requests")
      .insert({
        name: payload.name,
        email: payload.email,
        org: payload.org,
        notes: payload.notes || null,
        user_id: userId,
        status: "pending",
        source: "website",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting demo request:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to submit demo request" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Demo request created:", demoRequest.id);

    // Send email notification (with fallback if RESEND_API_KEY missing)
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("FROM_EMAIL") || "demo@wumihealth.com";
    const adminNotifyEmails = Deno.env.get("ADMIN_NOTIFY_EMAILS") || "";

    if (resendApiKey) {
      try {
        // Send user receipt email. It goes to an address the sender chose, so it repeats nothing they typed.
        // Its own try, so a timeout here does not stop the team notice below.
        try {
          const userEmailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            // Bounded, so the reply reaches the page well inside its 12-second wait.
            signal: AbortSignal.timeout(4000),
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [payload.email],
              subject: "Thanks for your demo request!",
              html: `
                <h2>Hello!</h2>
                <p>Thank you for requesting a demo of Wumi Health.</p>
                <p><strong>We'll get back to you within 24 hours.</strong></p>
                <p>No spam, just product love.</p>
                <p>Best regards,<br>The Wumi Health Team</p>
              `,
            }),
          });

          if (!userEmailResponse.ok) {
            console.error("Failed to send user email:", await userEmailResponse.text());
          } else {
            console.log("User receipt email sent to:", payload.email);
          }
        } catch (receiptError) {
          console.error("Receipt email error:", receiptError);
        }

        // Send admin notification
        if (adminNotifyEmails) {
          const adminEmails = adminNotifyEmails.split(",").map((e) => e.trim());
          const adminEmailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            signal: AbortSignal.timeout(4000),
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: adminEmails,
              subject: `New Demo Request from ${payload.org.replace(/\p{Cc}+/gu, " ")}`,
              html: `
                <h2>New Demo Request</h2>
                <ul>
                  <li><strong>Name:</strong> ${escapeHtml(payload.name)}</li>
                  <li><strong>Email:</strong> ${escapeHtml(payload.email)}</li>
                  <li><strong>Company:</strong> ${escapeHtml(payload.org)}</li>
                  ${payload.notes ? `<li><strong>Notes:</strong> ${escapeHtml(payload.notes)}</li>` : ""}
                  <li><strong>User ID:</strong> ${userId || "Anonymous"}</li>
                  <li><strong>Request ID:</strong> ${demoRequest.id}</li>
                </ul>
                <p><a href="${supabaseUrl}/project/_/editor/${demoRequest.id}">View in Dashboard</a></p>
              `,
            }),
          });

          if (!adminEmailResponse.ok) {
            console.error("Failed to send admin email:", await adminEmailResponse.text());
          } else {
            console.log("Admin notification sent");
          }
        }
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    } else {
      console.log("⚠️ RESEND_API_KEY not set. Emails not sent (logged instead):");
      console.log(`User receipt email would be sent to: ${payload.email}`);
      if (adminNotifyEmails) {
        console.log(`Admin notification would be sent to: ${adminNotifyEmails}`);
      }
    }

    return new Response(
      JSON.stringify({ ok: true, request_id: demoRequest.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in submit-demo-request:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
