import type { Learning } from "@/lib/types";
import { LEARNINGS_META } from "@/data/learnings/meta";
import { content1 } from "@/data/learnings/content1";
import { content2 } from "@/data/learnings/content2";
import { content3 } from "@/data/learnings/content3";
import { content4 } from "@/data/learnings/content4";
import { content5 } from "@/data/learnings/content5";
import { content6 } from "@/data/learnings/content6";
import { content7 } from "@/data/learnings/content7";
import { content8 } from "@/data/learnings/content8";
import { content9 } from "@/data/learnings/content9";
import { content10 } from "@/data/learnings/content10";
import { content11 } from "@/data/learnings/content11";
import { content12 } from "@/data/learnings/content12";
import { content13 } from "@/data/learnings/content13";
import { content14 } from "@/data/learnings/content14";
import { content15 } from "@/data/learnings/content15";
import { content16 } from "@/data/learnings/content16";
import { content17 } from "@/data/learnings/content17";
import { content18 } from "@/data/learnings/content18";
import { content19 } from "@/data/learnings/content19";
import { content20 } from "@/data/learnings/content20";
import { content21 } from "@/data/learnings/content21";
import { content22 } from "@/data/learnings/content22";
import { content23 } from "@/data/learnings/content23";
import { content24 } from "@/data/learnings/content24";
import { content25 } from "@/data/learnings/content25";
import { content26 } from "@/data/learnings/content26";
import { content27 } from "@/data/learnings/content27";
import { content28 } from "@/data/learnings/content28";

const CONTENT_BY_ID: Record<string, Learning["content"]> = {
  "learning-01": content1,
  "learning-02": content2,
  "learning-03": content3,
  "learning-04": content4,
  "learning-05": content5,
  "learning-06": content6,
  "learning-07": content7,
  "learning-08": content8,
  "learning-09": content9,
  "learning-10": content10,
  "learning-11": content11,
  "learning-12": content12,
  "learning-13": content13,
  "learning-14": content14,
  "learning-15": content15,
  "learning-16": content16,
  "learning-17": content17,
  "learning-18": content18,
  "learning-19": content19,
  "learning-20": content20,
  "learning-21": content21,
  "learning-22": content22,
  "learning-23": content23,
  "learning-24": content24,
  "learning-25": content25,
  "learning-26": content26,
  "learning-27": content27,
  "learning-28": content28,
};

export const LEARNINGS: Learning[] = LEARNINGS_META.map((meta) => ({
  ...meta,
  content: CONTENT_BY_ID[meta.id],
}));

export function getLearningById(id: string): Learning | undefined {
  return LEARNINGS.find((l) => l.id === id);
}

export const SKILL_TREE_GROUPS = Array.from(new Set(LEARNINGS.map((l) => l.moduleGroup)));
