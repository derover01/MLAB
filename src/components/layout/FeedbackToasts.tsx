"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Trophy } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function FeedbackToasts() {
  const lastXpGain = useAppStore((s) => s.lastXpGain);
  const clearXpToast = useAppStore((s) => s.clearXpToast);
  const lastAchievement = useAppStore((s) => s.lastAchievementUnlocked);
  const clearAchievementToast = useAppStore((s) => s.clearAchievementToast);

  useEffect(() => {
    if (!lastXpGain) return;
    const t = setTimeout(clearXpToast, 2200);
    return () => clearTimeout(t);
  }, [lastXpGain, clearXpToast]);

  useEffect(() => {
    if (!lastAchievement) return;
    const t = setTimeout(clearAchievementToast, 3200);
    return () => clearTimeout(t);
  }, [lastAchievement, clearAchievementToast]);

  return (
    <div className="fixed top-20 right-4 z-[60] flex flex-col items-end gap-2 pointer-events-none">
      <AnimatePresence>
        {lastXpGain && (
          <motion.div
            key={lastXpGain.reason + lastXpGain.amount}
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-lg"
          >
            <Sparkles size={15} />+{lastXpGain.amount} XP
            <span className="font-normal opacity-80 text-xs">{lastXpGain.reason}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {lastAchievement && (
          <motion.div
            key={lastAchievement.id}
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="flex items-center gap-2 rounded-xl bg-perfect text-white px-4 py-3 text-sm font-semibold shadow-lg"
          >
            <Trophy size={16} />
            <div>
              <div>Achievement freigeschaltet</div>
              <div className="text-xs font-normal opacity-90">{lastAchievement.title}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
