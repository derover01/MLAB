import type { SimulationCase } from "@/lib/types";
import { fitnessStudioCase } from "@/data/simulationCases/fitnessStudio";
import { autohausCase } from "@/data/simulationCases/autohaus";
import { fashionBrandCase } from "@/data/simulationCases/fashionBrand";
import { immobilienmaklerCase } from "@/data/simulationCases/immobilienmakler";
import { saasCase } from "@/data/simulationCases/saas";

export const SIMULATION_CASES: SimulationCase[] = [
  fitnessStudioCase,
  autohausCase,
  fashionBrandCase,
  immobilienmaklerCase,
  saasCase,
];

export function getSimulationCase(id: string): SimulationCase | undefined {
  return SIMULATION_CASES.find((c) => c.id === id);
}
