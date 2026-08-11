import type { SimulationCase } from "@/lib/types";
import { fitnessStudioCase } from "@/data/simulationCases/fitnessStudio";

export const SIMULATION_CASES: SimulationCase[] = [fitnessStudioCase];

export function getSimulationCase(id: string): SimulationCase | undefined {
  return SIMULATION_CASES.find((c) => c.id === id);
}
