import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Server-side client (Server Components, Route Handlers, Server Actions).
// Uses the request's cookies to read/refresh the current session — never
// exposes anything beyond what the anon key + RLS already allow.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component without a mutable response —
            // safe to ignore as long as middleware also refreshes the session.
          }
        },
      },
    },
  );
}
