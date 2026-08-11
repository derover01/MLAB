"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { SkillScores } from "@/lib/types";
import { SKILL_LABELS } from "@/lib/types";

export function SkillRadarChart({ scores }: { scores: SkillScores }) {
  const data = (Object.keys(SKILL_LABELS) as (keyof SkillScores)[]).map((key) => ({
    skill: SKILL_LABELS[key],
    score: scores[key],
  }));

  return (
    <div className="h-72 w-full" role="img" aria-label="Radar-Diagramm der Marketing-Skills">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--chart-grid)" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: "var(--chart-ink-secondary)", fontSize: 11 }}
          />
          <PolarRadiusAxis
            domain={[0, 100]}
            tick={{ fill: "var(--chart-ink-muted)", fontSize: 9 }}
            tickCount={5}
            axisLine={false}
          />
          <Radar
            name="Skill Score"
            dataKey="score"
            stroke="var(--chart-1)"
            fill="var(--chart-1)"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
