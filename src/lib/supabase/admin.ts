import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Service-role client: bypasses Row Level Security entirely. Only ever used
// from Route Handlers / Server Actions for admin-only operations (creating
// accounts). The `server-only` import makes any accidental client-side
// import a build error, and SUPABASE_SERVICE_ROLE_KEY is never prefixed
// with NEXT_PUBLIC_, so it is never sent to the browser bundle.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
