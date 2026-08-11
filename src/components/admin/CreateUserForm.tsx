"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";

export function CreateUserForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Account konnte nicht erstellt werden.");
        return;
      }
      setSuccess(`Account "${username}" wurde erstellt.`);
      setUsername("");
      setEmail("");
      setPassword("");
      setRole("user");
      router.refresh();
    } catch {
      setError("Verbindung fehlgeschlagen. Bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader title="Neuen Account erstellen" subtitle="Der Zugang funktioniert von jedem Gerät." action={<UserPlus size={16} className="text-primary" />} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-foreground-muted">Benutzername</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-foreground-muted">E-Mail</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-foreground-muted">Passwort</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-foreground-muted">Rolle</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "user" | "admin")}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="user">Nutzer</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </div>

        {error && <FeedbackCard tier="critical" title="Fehler" body={error} />}
        {success && <FeedbackCard tier="success" title="Erledigt" body={success} />}

        <Button type="submit" disabled={loading}>
          {loading ? "Erstelle…" : "Account erstellen"}
        </Button>
      </form>
    </Card>
  );
}
