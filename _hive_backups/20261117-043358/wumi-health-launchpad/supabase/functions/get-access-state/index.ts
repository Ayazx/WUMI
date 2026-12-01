import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch user's profile to check demo_access
    const { data: profile } = await supabase
      .from("profiles")
      .select("demo_access")
      .eq("id", user.id)
      .maybeSingle();

    let demoAccess = profile?.demo_access ?? false;

    // Auto-grant if email has an approved request but profile not yet updated
    if (!demoAccess && user.email) {
      const { data: approvedRequest } = await supabase
        .from("demo_requests")
        .select("id")
        .eq("email", user.email)
        .eq("status", "approved")
        .limit(1)
        .maybeSingle();

      if (approvedRequest) {
        await supabase
          .from("profiles")
          .update({ demo_access: true })
          .eq("id", user.id);
        demoAccess = true;
      }
    }

    return new Response(
      JSON.stringify({ demo_access: demoAccess }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in get-access-state:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
