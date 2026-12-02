import type { Metadata } from "next";
import {
  Swords,
  Zap,
  Trophy,
  Compass,
  Layers,
  TrendingUp,
  Route,
  BarChart3,
  AlarmClock,
  Sparkles,
  BrainCircuit,
  Users,
} from "lucide-react";
import { StoreBadges } from "@/components/ui/store-badges";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore every feature inside REAL LEVELING — daily missions, XP & levels, Hunter ranks, multi-stage dungeons, progression paths, GPS activity quests, AI Coach, and smart alarms.",
  alternates: { canonical: "https://realleveling.com/features" },
};

const features = [
  {
    icon: Swords,
    title: "Real-Life Quests & Daily Missions",
    description:
      "Take on structured daily fitness, hydration, deep work, and mindfulness challenges alongside custom personal missions.",
    tags: ["Quests", "Daily Missions"],
  },
  {
    icon: Zap,
    title: "XP Rewards & Level Progression",
    description:
      "Earn XP for every mission and Quest Board task you complete, filling your level bar as you progress.",
    tags: ["XP", "Levels"],
  },
  {
    icon: Trophy,
    title: "Hunter Ranks & Achievements",
    description:
      "Rise through verified rank tiers such as R1 Starter, R2 Builder, and R3 Grinder while unlocking milestone achievements.",
    tags: ["Ranks", "Badges"],
  },
  {
    icon: Compass,
    title: "Fitness, Combat & Custom Paths",
    description:
      "Select training focuses tailored to your goals — fitness conditioning, combat drills, or custom habit progression paths.",
    tags: ["Paths", "Training"],
  },
  {
    icon: Layers,
    title: "Multi-Stage Dungeons & Challenges",
    description:
      "Push consistency through progressive multi-day challenges and collective boss events designed to test discipline.",
    tags: ["Challenges", "Dungeons"],
  },
  {
    icon: TrendingUp,
    title: "Skills & Attribute Development",
    description:
      "Develop key real-world attributes including Strength, Agility, Vitality, Discipline, and Focus through daily action.",
    tags: ["Attributes", "Skills"],
  },
  {
    icon: Route,
    title: "Walking, Running & Cycling Quests",
    description:
      "Convert real-world cardio movement and walking, running, or cycling activity quests into XP and active progress.",
    tags: ["Cardio", "Activity"],
  },
  {
    icon: BarChart3,
    title: "Progress Captures & Performance Reports",
    description:
      "View monthly streak calendars, Challenge Day completion percentages, personal records, and daily XP summaries.",
    tags: ["Reports", "Streaks"],
  },
  {
    icon: AlarmClock,
    title: "Smart Alarms & Task Reminders",
    description:
      "Schedule date-based reminders, weekday or daily schedules, and smart alarm alerts directly on your Quest Board.",
    tags: ["Alarms", "Reminders"],
  },
  {
    icon: BrainCircuit,
    title: "AI Coach & Personal Strategy",
    description:
      "Get personalized coaching across Career, Health, Skills, and Life, turning 90-day ambitions into daily steps.",
    tags: ["Coach", "Guidance"],
  },
  {
    icon: Users,
    title: "Global & Friends Leaderboards",
    description:
      "Compare your rank on Global and Friends leaderboards, search levelers by username, and stay motivated together.",
    tags: ["Social", "Leaderboard"],
  },
  {
    icon: Sparkles,
    title: "Personal Growth & Habit Tracking",
    description:
      "Build durable daily routines with task notes, Coin & Gem rewards, inventory customization, and streak accountability.",
    tags: ["Habits", "Self-Improvement"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A] relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[560px] h-[560px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-6">
            REAL LEVELING Features
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            Built to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Level Up Your Real Life
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto text-balance mb-8">
            Every system inside REAL LEVELING works together to turn daily
            effort, fitness, and discipline into tangible RPG progression.
          </p>
          <div className="flex justify-center">
            <StoreBadges compact ctaLabel="DOWNLOAD REAL LEVELING" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col p-6 rounded-2xl bg-[#071024]/85 border border-white/10 hover:border-cyan-400/45 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>
                <h2 className="text-lg font-bold text-white mb-2 font-heading">
                  {feature.title}
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-600/15 border border-cyan-400/25 text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center p-10 rounded-3xl bg-gradient-to-b from-[#0A1633]/90 to-[#040916] border border-cyan-400/30">
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mb-3">
            Available Now on Google Play
          </h2>
          <p className="text-slate-300 mb-7 max-w-xl mx-auto">
            Download REAL LEVELING today on Android and begin building
            streaks, completing daily quests, and rising through the ranks.
          </p>
          <div className="flex justify-center">
            <StoreBadges ctaLabel="DOWNLOAD REAL LEVELING" />
          </div>
        </div>
      </div>
    </div>
  );
}
