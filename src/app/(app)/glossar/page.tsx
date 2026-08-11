"use client";

import { useMemo, useState } from "react";
import { GLOSSARY } from "@/data/glossary";
import { Card } from "@/components/ui/Card";
import { Search } from "lucide-react";

export default function GlossaryPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof GLOSSARY> = {};
    for (const term of [...filtered].sort((a, b) => a.term.localeCompare(b.term))) {
      const letter = term.term[0].toUpperCase();
      groups[letter] = groups[letter] || [];
      groups[letter].push(term);
    }
    return groups;
  }, [filtered]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Glossar</h1>
        <p className="text-sm text-foreground-muted mt-1">
          {GLOSSARY.length} Marketingbegriffe von A-Z, mit Definition, Beispiel und Formel.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Begriff suchen…"
          className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      {Object.keys(grouped).length === 0 && (
        <p className="text-sm text-foreground-muted">Keine Treffer für &quot;{query}&quot;.</p>
      )}

      {Object.entries(grouped).map(([letter, terms]) => (
        <div key={letter}>
          <h2 className="text-sm font-semibold text-foreground-muted mb-3">{letter}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {terms.map((term) => (
              <Card key={term.id}>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-semibold text-foreground">{term.term}</h3>
                  <span className="text-[10px] uppercase tracking-wide text-foreground-muted">
                    {term.category}
                  </span>
                </div>
                <p className="text-xs text-foreground-muted">{term.definition}</p>
                {term.formula && (
                  <p className="text-xs font-mono mt-2 text-primary bg-primary-soft rounded px-2 py-1 inline-block">
                    {term.formula}
                  </p>
                )}
                {term.example && (
                  <p className="text-xs text-foreground-muted mt-2">
                    <span className="font-medium text-foreground">Beispiel:</span> {term.example}
                  </p>
                )}
                <p className="text-xs text-foreground-muted mt-2">
                  <span className="font-medium text-foreground">Warum wichtig:</span> {term.whyItMatters}
                </p>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
