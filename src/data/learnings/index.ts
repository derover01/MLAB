import type { Learning } from "@/lib/types";
import { LEARNINGS_META } from "@/data/learnings/meta";
import { content1 } from "@/data/learnings/content1";
import { content2 } from "@/data/learnings/content2";
import { content3 } from "@/data/learnings/content3";
import { content4 } from "@/data/learnings/content4";
import { content5 } from "@/data/learnings/content5";

const CONTENT_BY_ID: Record<string, Learning["content"]> = {
  "learning-01": content1,
  "learning-02": content2,
  "learning-03": content3,
  "learning-04": content4,
  "learning-05": content5,
};

export const LEARNINGS: Learning[] = LEARNINGS_META.map((meta) => ({
  ...meta,
  content: CONTENT_BY_ID[meta.id],
}));

export function getLearningById(id: string): Learning | undefined {
  return LEARNINGS.find((l) => l.id === id);
}

export const SKILL_TREE_GROUPS = Array.from(new Set(LEARNINGS.map((l) => l.moduleGroup)));
