// One-off setup script: creates the initial admin account.
// Run once, after .env.local is filled in, with:
//   npm run seed:admin

import { createClient } from "@supabase/supabase-js";

const ADMIN = {
  username: "Maro",
  email: "schmidtmartin930@gmail.com",
  password: "m2026",
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Fill in .env.local first (copy from .env.local.example), then re-run:\n" +
      "  npm run seed:admin",
  );
  process.exit(1);
}

const admin = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: existing } = await admin
  .from("profiles")
  .select("id, username")
  .eq("username", ADMIN.username)
  .maybeSingle();

if (existing) {
  console.log(`Account "${ADMIN.username}" already exists — nothing to do.`);
  process.exit(0);
}

const { data: created, error: createError } = await admin.auth.admin.createUser({
  email: ADMIN.email,
  password: ADMIN.password,
  email_confirm: true,
});

if (createError || !created.user) {
  console.error("Failed to create auth user:", createError?.message);
  process.exit(1);
}

const { error: profileError } = await admin.from("profiles").insert({
  id: created.user.id,
  username: ADMIN.username,
  email: ADMIN.email,
  role: "admin",
});

if (profileError) {
  console.error("Failed to create profile row:", profileError.message);
  console.error("Rolling back auth user...");
  await admin.auth.admin.deleteUser(created.user.id);
  process.exit(1);
}

console.log(`Admin account created: username "${ADMIN.username}", email ${ADMIN.email}.`);
