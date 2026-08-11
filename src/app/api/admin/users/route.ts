import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  return profile?.role === "admin" ? user : null;
}

export async function POST(request: Request) {
  const caller = await requireAdmin();
  if (!caller) {
    return NextResponse.json({ error: "Nicht autorisiert." }, { status: 403 });
  }

  const { username, email, password, role } = (await request.json()) as {
    username?: string;
    email?: string;
    password?: string;
    role?: "user" | "admin";
  };

  if (!username?.trim() || !email?.trim() || !password) {
    return NextResponse.json(
      { error: "Benutzername, E-Mail und Passwort sind erforderlich." },
      { status: 400 },
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Das Passwort muss mindestens 6 Zeichen lang sein." },
      { status: 400 },
    );
  }

  const admin = createAdminClient();

  const { data: existing } = await admin
    .from("profiles")
    .select("id")
    .eq("username", username.trim())
    .maybeSingle();
  if (existing) {
    return NextResponse.json({ error: "Dieser Benutzername ist bereits vergeben." }, { status: 409 });
  }

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email: email.trim(),
    password,
    email_confirm: true,
  });
  if (createError || !created.user) {
    return NextResponse.json(
      { error: createError?.message ?? "Account konnte nicht erstellt werden." },
      { status: 400 },
    );
  }

  const { error: profileError } = await admin.from("profiles").insert({
    id: created.user.id,
    username: username.trim(),
    email: email.trim(),
    role: role === "admin" ? "admin" : "user",
  });
  if (profileError) {
    // Roll back the auth user so we don't leave an orphaned account behind.
    await admin.auth.admin.deleteUser(created.user.id);
    return NextResponse.json({ error: profileError.message }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
