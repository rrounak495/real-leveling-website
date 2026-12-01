import { Hero } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about-section";
import { LevoRunShowcase } from "@/components/sections/levorun-showcase";
import { TaskReminderSection } from "@/components/sections/task-reminders";
import { ProductPortfolio } from "@/components/sections/product-portfolio";
import { Demo } from "@/components/sections/demo";
import { Waitlist } from "@/components/sections/waitlist";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#02040A]">
      <Hero />
      <LevoRunShowcase />
      <TaskReminderSection />
      <AboutSection />
      <ProductPortfolio />
      <Demo />
      <Waitlist />
    </main>
  );
}
