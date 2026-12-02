import { Hero } from "@/components/sections/hero";
import { RealLevelingShowcase } from "@/components/sections/real-leveling-showcase";
import { QuestsDungeonsSection } from "@/components/sections/quests-dungeons-section";
import { XpProgressionSection } from "@/components/sections/xp-progression-section";
import { TaskReminderSection } from "@/components/sections/task-reminders";
import { AboutSection } from "@/components/sections/about-section";
import { DownloadSection } from "@/components/sections/download-section";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#02040A]">
      <Hero />
      <RealLevelingShowcase />
      <QuestsDungeonsSection />
      <XpProgressionSection />
      <TaskReminderSection />
      <AboutSection />
      <DownloadSection />
    </main>
  );
}
