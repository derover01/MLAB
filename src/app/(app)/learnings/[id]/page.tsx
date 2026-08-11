import { notFound } from "next/navigation";
import { getLearningById } from "@/data/learnings";
import { LearningViewer } from "@/components/learning/LearningViewer";

export default async function LearningDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const learning = getLearningById(id);

  if (!learning || !learning.content) {
    notFound();
  }

  return <LearningViewer learning={learning} />;
}
