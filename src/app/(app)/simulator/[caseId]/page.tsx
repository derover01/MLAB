import { notFound } from "next/navigation";
import { getSimulationCase } from "@/data/simulationCases";
import { SimulationRunner } from "@/components/simulation/SimulationRunner";

export default async function SimulatorCasePage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = await params;
  const simCase = getSimulationCase(caseId);
  if (!simCase) notFound();

  return <SimulationRunner simCase={simCase} />;
}
