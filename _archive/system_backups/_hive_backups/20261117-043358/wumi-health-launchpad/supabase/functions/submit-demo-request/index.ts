import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface DemoRequestPayload {
  name: string;
  email: string;
  org: string;
  notes?: string;
  phone?: string;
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

    const payload: DemoRequestPayload = await req.json();

    // Validate required fields
    if (!payload.name || !payload.email || !payload.org) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: name, email, org" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Insert demo request
    const { data: demoRequest, error: insertError } = await supabase
      .from("demo_requests")
      .insert({
        name: payload.name,
        email: payload.email,
        org: payload.org,
        notes: payload.notes || null,
        phone: payload.phone || null,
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
        // Send user receipt email
        const userEmailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [payload.email],
            subject: "Thanks for your demo request!",
            html: `
              <h2>Hello ${payload.name}!</h2>
              <p>Thank you for requesting a demo of Wumi Health.</p>
              <p><strong>We'll get back to you within 24 hours.</strong></p>
              <p>Here's what you submitted:</p>
              <ul>
                <li><strong>Company:</strong> ${payload.org}</li>
                <li><strong>Email:</strong> ${payload.email}</li>
                ${payload.notes ? `<li><strong>Notes:</strong> ${payload.notes}</li>` : ""}
              </ul>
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

        // Send admin notification
        if (adminNotifyEmails) {
          const adminEmails = adminNotifyEmails.split(",").map((e) => e.trim());
          const adminEmailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: adminEmails,
              subject: `New Demo Request from ${payload.org}`,
              html: `
                <h2>New Demo Request</h2>
                <ul>
                  <li><strong>Name:</strong> ${payload.name}</li>
                  <li><strong>Email:</strong> ${payload.email}</li>
                  <li><strong>Company:</strong> ${payload.org}</li>
                  ${payload.phone ? `<li><strong>Phone:</strong> ${payload.phone}</li>` : ""}
                  ${payload.notes ? `<li><strong>Notes:</strong> ${payload.notes}</li>` : ""}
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
