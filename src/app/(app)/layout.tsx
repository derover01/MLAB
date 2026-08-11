import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { FeedbackToasts } from "@/components/layout/FeedbackToasts";
import { OnboardingGate } from "@/components/layout/OnboardingGate";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <OnboardingGate />
      <Sidebar />
      <div className="md:pl-60 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8 pb-20 md:pb-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
      <MobileNav />
      <FeedbackToasts />
    </div>
  );
}
