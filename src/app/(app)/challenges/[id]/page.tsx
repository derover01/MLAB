import { notFound } from "next/navigation";
import { getChallenge } from "@/data/challenges";
import { ChallengeRunner } from "@/components/challenge/ChallengeRunner";

export default async function ChallengeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const challenge = getChallenge(id);
  if (!challenge) notFound();

  return <ChallengeRunner challenge={challenge} />;
}
