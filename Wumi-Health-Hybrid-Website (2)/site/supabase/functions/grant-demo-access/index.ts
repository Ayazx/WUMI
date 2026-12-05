import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface GrantAccessPayload {
  request_id?: string;
  email?: string;
  user_id?: string;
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

    // Check if user is admin
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: No auth token provided" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: Invalid token" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if user has admin role using SQL function
    const { data: isAdmin, error: roleError } = await supabase
      .rpc("has_role", { _user_id: user.id, _role: "admin" });

    if (roleError || !isAdmin) {
      return new Response(
        JSON.stringify({ error: "Forbidden: Admin access required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const payload: GrantAccessPayload = await req.json();

    let targetUserId: string | null = null;
    let targetEmail: string | null = null;
    const demoRequestId: string | null = payload.request_id || null;

    // If request_id provided, fetch the demo request
    if (payload.request_id) {
      const { data: demoRequest, error: fetchError } = await supabase
        .from("demo_requests")
        .select("user_id, email")
        .eq("id", payload.request_id)
        .single();

      if (fetchError || !demoRequest) {
        return new Response(
          JSON.stringify({ error: "Demo request not found" }),
          { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      targetUserId = demoRequest.user_id;
      targetEmail = demoRequest.email;
    } else if (payload.user_id) {
      targetUserId = payload.user_id;
    } else if (payload.email) {
      targetEmail = payload.email;
    } else {
      return new Response(
        JSON.stringify({ error: "Must provide request_id, user_id, or email" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // If we have user_id, grant access directly
    if (targetUserId) {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ demo_access: true })
        .eq("id", targetUserId);

      if (updateError) {
        console.error("Error granting demo access:", updateError);
        return new Response(
          JSON.stringify({ error: "Failed to grant demo access" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      console.log("Demo access granted to user:", targetUserId);

      // Update demo request status if request_id provided
      if (demoRequestId) {
        await supabase
          .from("demo_requests")
          .update({
            status: "approved",
            approved_by: user.id,
            approved_at: new Date().toISOString(),
          })
          .eq("id", demoRequestId);
      }

      // Send approval email
      const resendApiKey = Deno.env.get("RESEND_API_KEY");
      const fromEmail = Deno.env.get("FROM_EMAIL") || "demo@wumihealth.com";

      if (resendApiKey && targetEmail) {
        try {
          const emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [targetEmail],
              subject: "You're approved — Access the Wumi Health Demo",
              html: `
                <h2>Great news! Your demo access has been approved.</h2>
                <p>You can now access the AI-powered HMIS demo:</p>
                <p><a href="${supabaseUrl.replace("supabase.co", "lovable.app")}/see-demo" style="display: inline-block; background: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Demo</a></p>
                <p>Sign in and start exploring how Wumi Health can transform your healthcare operations.</p>
                <p>Best regards,<br>The Wumi Health Team</p>
              `,
            }),
          });

          if (!emailResponse.ok) {
            console.error("Failed to send approval email:", await emailResponse.text());
          } else {
            console.log("Approval email sent to:", targetEmail);
          }
        } catch (emailError) {
          console.error("Email error:", emailError);
        }
      } else {
        console.log("⚠️ RESEND_API_KEY not set or no email. Approval email not sent.");
      }

      return new Response(
        JSON.stringify({ ok: true, granted_to: { user_id: targetUserId } }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // If only email provided, try to find user or invite
    if (targetEmail) {
      // Try to find user by email
      const { data: authUsers, error: listError } = await supabase.auth.admin.listUsers();

      if (listError) {
        console.error("Error listing users:", listError);
      } else {
        const foundUser = authUsers.users.find((u) => u.email === targetEmail);
        if (foundUser) {
          // Grant access to found user
          const { error: updateError } = await supabase
            .from("profiles")
            .update({ demo_access: true })
            .eq("id", foundUser.id);

          if (updateError) {
            console.error("Error granting demo access:", updateError);
            return new Response(
              JSON.stringify({ error: "Failed to grant demo access" }),
              { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
          }

          // Update demo request
          if (demoRequestId) {
            await supabase
              .from("demo_requests")
              .update({
                status: "approved",
                approved_by: user.id,
                approved_at: new Date().toISOString(),
              })
              .eq("id", demoRequestId);
          }

          console.log("Demo access granted to existing user:", foundUser.id);

          // Send approval email (same as above)
          const resendApiKey = Deno.env.get("RESEND_API_KEY");
          const fromEmail = Deno.env.get("FROM_EMAIL") || "demo@wumihealth.com";

          if (resendApiKey) {
            try {
              await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${resendApiKey}`,
                },
                body: JSON.stringify({
                  from: fromEmail,
                  to: [targetEmail],
                  subject: "You're approved — Access the Wumi Health Demo",
                  html: `
                    <h2>Great news! Your demo access has been approved.</h2>
                    <p>You can now access the AI-powered HMIS demo:</p>
                    <p><a href="${supabaseUrl.replace("supabase.co", "lovable.app")}/see-demo" style="display: inline-block; background: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Demo</a></p>
                    <p>Sign in and start exploring how Wumi Health can transform your healthcare operations.</p>
                    <p>Best regards,<br>The Wumi Health Team</p>
                  `,
                }),
              });
            } catch (emailError) {
              console.error("Email error:", emailError);
            }
          }

          return new Response(
            JSON.stringify({ ok: true, granted_to: { user_id: foundUser.id } }),
            { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
      }

      // User not found, send invite
      const { data: inviteData, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(
        targetEmail,
        {
          redirectTo: `${supabaseUrl.replace("supabase.co", "lovable.app")}/see-demo`,
        }
      );

      if (inviteError) {
        console.error("Error inviting user:", inviteError);
        return new Response(
          JSON.stringify({ error: "Failed to invite user" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      console.log("User invited:", targetEmail);

      // Update demo request
      if (demoRequestId) {
        await supabase
          .from("demo_requests")
          .update({
            status: "approved",
            approved_by: user.id,
            approved_at: new Date().toISOString(),
          })
          .eq("id", demoRequestId);
      }

      return new Response(
        JSON.stringify({ ok: true, granted_to: { email: targetEmail, invited: true } }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Unable to grant access" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in grant-demo-access:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
