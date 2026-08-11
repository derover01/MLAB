import type { Challenge } from "@/lib/types";
import { trafficNoSalesChallenge } from "@/data/challenges/trafficNoSales";

export const CHALLENGES: Challenge[] = [trafficNoSalesChallenge];

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}
