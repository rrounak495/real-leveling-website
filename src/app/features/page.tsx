import type { Metadata } from "next";
import Link from "next/link";
import {
  Footprints,
  Route,
  Target,
  Flame,
  BarChart3,
  Zap,
  CheckSquare,
  CalendarClock,
  BellRing,
} from "lucide-react";
import { StoreBadges } from "@/components/ui/store-badges";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore the features built into LevoRun (live on Google Play) and REAL LEVELING — step tracking, GPS running, XP progression, task reminders, leaderboards, and more.",
  alternates: { canonical: "https://realleveling.com/features" },
};

const levorunFeatures = [
  {
    icon: Footprints,
    title: "Daily Step Tracking",
    description:
      "Track daily steps with on-device hardware step counting and animated daily progress rings.",
    tags: ["Pedometer", "Daily Goal"],
  },
  {
    icon: Route,
    title: "Walking & Running Tracking",
    description:
      "Record outdoor walks and runs with live distance, pace, active duration, and route mapping.",
    tags: ["Fitness", "GPS Tracking"],
  },
  {
    icon: Target,
    title: "Fitness Goals",
    description:
      "Set daily step and workout targets to stay focused and build lasting consistency.",
    tags: ["Goals", "Habits"],
  },
  {
    icon: Flame,
    title: "Distance, Time & Calorie Targets",
    description:
      "Monitor distance covered, active minutes, and estimated calories burned across every session.",
    tags: ["Metrics", "Targets"],
  },
  {
    icon: BarChart3,
    title: "Activity History & Statistics",
    description:
      "Review historical workouts, weekly trends, and personal records in an intuitive dashboard.",
    tags: ["Analytics", "History"],
  },
  {
    icon: Zap,
    title: "XP & Level Progression",
    description:
      "Earn Experience Points for real-world movement and level up your profile through milestone badges.",
    tags: ["Progression", "Badges"],
  },
  {
    icon: CheckSquare,
    title: "Task Management",
    description:
      "Organize daily responsibilities and fitness routines in one streamlined task manager.",
    tags: ["Productivity", "Tasks"],
  },
  {
    icon: CalendarClock,
    title: "Date-based Task Reminders",
    description:
      "Select specific dates for upcoming tasks so important deadlines and routines stay visible.",
    tags: ["Calendar", "Scheduling"],
  },
  {
    icon: BellRing,
    title: "Notifications and Alarm Reminders",
    description:
      "Receive timely notifications and alarm reminders so you never forget what needs to be done.",
    tags: ["Alerts", "Alarms"],
  },
];

const realLevelingFeatures = [
  {
    title: "Daily Missions",
    description:
      "Structured fitness and self-improvement missions tailored to your chosen progression path.",
  },
  {
    title: "XP & Level System",
    description:
      "Earn XP for completed missions and advance your rank across levels.",
  },
  {
    title: "Rank & Leaderboards",
    description:
      "Compare consistency and climb weekly and all-time rankings alongside the community.",
  },
  {
    title: "Diamond Progression",
    description:
      "Secondary progression currency earned through consistent effort and milestones.",
  },
  {
    title: "Social Feed & Community",
    description:
      "Share progress posts, connect with friends and rivals, and participate in Boss Battles.",
  },
  {
    title: "Profile & Achievements",
    description:
      "Unlock milestone achievements and track personal records on your evolving profile.",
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
            Product Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            Features Built for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Daily Progress
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto text-balance mb-8">
            Explore the verified features live in LevoRun on Google Play and in
            REAL LEVELING Closed Testing.
          </p>
          <div className="flex justify-center">
            <StoreBadges compact ctaLabel="Download LevoRun on Google Play" />
          </div>
        </div>

        {/* LevoRun Features */}
        <section className="mb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
                Available Now • Android
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mt-1">
                LevoRun Features
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-xs font-bold text-cyan-300 uppercase">
              LIVE on Google Play
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levorunFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col p-6 rounded-2xl bg-[#071024]/80 border border-white/10 hover:border-cyan-400/40 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-cyan-400/25 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">
                    {feature.title}
                  </h3>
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
        </section>

        {/* REAL LEVELING Closed Testing Features */}
        <section className="mb-16 p-8 sm:p-10 rounded-3xl bg-[#071024]/60 border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
                Google Play Closed Testing
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mt-1">
                REAL LEVELING Features
              </h2>
            </div>
            <Link
              href="/#waitlist"
              className="text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
            >
              Join Early Access Waitlist →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {realLevelingFeatures.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-[#02040A] border border-white/10"
              >
                <h3 className="text-base font-bold text-white font-heading mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
