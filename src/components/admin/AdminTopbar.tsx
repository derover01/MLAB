"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FlaskConical, LogOut, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function AdminTopbar({ username, email }: { username: string; email: string }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="border-b border-border bg-surface">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 md:px-8 h-16">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FlaskConical size={16} />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-tight">Admin Dashboard</p>
            <p className="text-xs text-foreground-muted leading-tight">
              {username} · {email}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/dashboard">
            <Button variant="secondary" size="sm">
              <ExternalLink size={14} /> Zur App
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut size={14} /> Abmelden
          </Button>
        </div>
      </div>
    </header>
  );
}
