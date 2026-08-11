import type { Challenge } from "@/lib/types";
import { trafficNoSalesChallenge } from "@/data/challenges/trafficNoSales";
import { ctrTooLowChallenge } from "@/data/challenges/ctrTooLow";
import { budgetBurningChallenge } from "@/data/challenges/budgetBurning";
import { socialMediaStagnantChallenge } from "@/data/challenges/socialMediaStagnant";
import { leadsNoCustomersChallenge } from "@/data/challenges/leadsNoCustomers";

export const CHALLENGES: Challenge[] = [
  trafficNoSalesChallenge,
  ctrTooLowChallenge,
  budgetBurningChallenge,
  socialMediaStagnantChallenge,
  leadsNoCustomersChallenge,
];

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}
