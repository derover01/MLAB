"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";

export function OnboardingGate() {
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const onboardingComplete = useAppStore((s) => s.onboardingComplete);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;
    if (!onboardingComplete && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [hasHydrated, onboardingComplete, pathname, router]);

  return null;
}
