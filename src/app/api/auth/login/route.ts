import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const { username, password } = (await request.json()) as {
    username?: string;
    password?: string;
  };

  if (!username || !password) {
    return NextResponse.json({ error: "Benutzername und Passwort erforderlich." }, { status: 400 });
  }

  // Login is by username, but Supabase Auth signs in by email — look the
  // email up server-side via the service-role client so the anon key never
  // needs read access to the profiles table for this.
  const admin = createAdminClient();
  const { data: profile, error: lookupError } = await admin
    .from("profiles")
    .select("email, role, username")
    .eq("username", username.trim())
    .maybeSingle();

  if (lookupError || !profile) {
    return NextResponse.json({ error: "Ungültiger Benutzername oder Passwort." }, { status: 401 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: profile.email,
    password,
  });

  if (error || !data.session) {
    return NextResponse.json({ error: "Ungültiger Benutzername oder Passwort." }, { status: 401 });
  }

  return NextResponse.json({ success: true, role: profile.role, username: profile.username });
}
