"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu, Sparkles, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getLevelProgress } from "@/data/levels";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { cn } from "@/lib/utils";

export function Topbar() {
  const xp = useAppStore((s) => s.xp);
  const streak = useAppStore((s) => s.streakDays);
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const { current } = getLevelProgress(xp);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface/90 backdrop-blur px-4 md:pl-6 md:pr-6">
      <button
        type="button"
        className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground-muted"
        onClick={() => setDrawerOpen(true)}
        aria-label="Menü öffnen"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-2 md:hidden font-semibold text-sm">Marketing Lab</div>

      <div className="hidden md:block" />

      <div className="flex items-center gap-3">
        {hasHydrated && (
          <>
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-foreground-muted">
              <Flame size={14} className="text-warning" />
              {streak} Tage Streak
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles size={14} />
              {xp} XP · {current.title}
            </div>
          </>
        )}
        <ThemeToggle />
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-surface border-r border-border p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-sm">Menü</span>
              <button onClick={() => setDrawerOpen(false)} aria-label="Schließen">
                <X size={18} />
              </button>
            </div>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                      active ? "bg-primary-soft text-primary" : "text-foreground-muted",
                    )}
                  >
                    <Icon size={17} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
