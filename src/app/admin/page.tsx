import { createClient } from "@/lib/supabase/server";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatTile } from "@/components/ui/StatTile";
import { CreateUserForm } from "@/components/admin/CreateUserForm";
import { LEARNINGS } from "@/data/learnings";
import { SIMULATION_CASES } from "@/data/simulationCases";
import { CHALLENGES } from "@/data/challenges";
import { GLOSSARY } from "@/data/glossary";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Users } from "lucide-react";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: profiles } = await supabase
    .from("profiles")
    .select("username, email, role, created_at")
    .order("created_at", { ascending: false });

  const learningsWithContent = LEARNINGS.filter((l) => l.content).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Accounts verwalten und einen Überblick über die Plattform behalten.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatTile label="Learnings" value={`${learningsWithContent}/${LEARNINGS.length}`} />
        <StatTile label="Simulation Cases" value={String(SIMULATION_CASES.length)} />
        <StatTile label="Challenges" value={String(CHALLENGES.length)} />
        <StatTile label="Glossar-Begriffe" value={String(GLOSSARY.length)} />
        <StatTile label="Achievements" value={String(ACHIEVEMENTS.length)} />
      </div>

      <CreateUserForm />

      <Card>
        <CardHeader
          title="Accounts"
          subtitle={`${profiles?.length ?? 0} registrierte Accounts`}
          action={<Users size={16} className="text-primary" />}
        />
        {!profiles || profiles.length === 0 ? (
          <p className="text-sm text-foreground-muted">Noch keine Accounts.</p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-foreground-muted border-b border-border">
                  <th className="py-2 pr-4">Benutzername</th>
                  <th className="py-2 pr-4">E-Mail</th>
                  <th className="py-2 pr-4">Rolle</th>
                  <th className="py-2 pr-4">Erstellt am</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((p) => (
                  <tr key={p.username} className="border-b border-border/50">
                    <td className="py-2 pr-4 font-medium">{p.username}</td>
                    <td className="py-2 pr-4 text-foreground-muted">{p.email}</td>
                    <td className="py-2 pr-4">
                      <Badge tone={p.role === "admin" ? "perfect" : "neutral"}>{p.role}</Badge>
                    </td>
                    <td className="py-2 pr-4 text-foreground-muted">
                      {new Date(p.created_at).toLocaleDateString("de-DE")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
