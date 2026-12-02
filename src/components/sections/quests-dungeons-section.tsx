"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Compass, Layers, Route, CheckCircle2 } from "lucide-react";

const questPillars = [
  {
    icon: Compass,
    title: "Fitness, Combat & Custom Progression Paths",
    description:
      "Select a progression path that matches your real-world focus — build strength and endurance, follow structured combat conditioning, or customize your own habit missions.",
  },
  {
    icon: Layers,
    title: "Multi-Stage Dungeons & Challenges",
    description:
      "Commit to progressive multi-day challenges (Day 1 to Day 30 and beyond) where consecutive completed objectives unlock milestone XP bonuses.",
  },
  {
    icon: Route,
    title: "Walking, Running & Cycling GPS Quests",
    description:
      "Take quests outdoors with walking, running, and cycling movement tracking that transforms real distance and active energy into RPG progress.",
  },
  {
    icon: Flame,
    title: "Personal Growth & AI Coach Guidance",
    description:
      "Stay consistent across Career, Health, Skills, and Life with built-in Coach prompts and 90-day goal breakdowns.",
  },
];

export function QuestsDungeonsSection() {
  return (
    <section
      id="quests"
      className="relative py-24 lg:py-32 bg-[#02040A] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[520px] h-[520px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Real Play Store Challenge Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center gap-4 items-center relative"
          >
            <div className="relative w-[240px] sm:w-[270px] aspect-[9/16.2] rounded-[2.2rem] overflow-hidden border-[5px] border-[#0E1B3A] bg-[#05051A] shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(37,99,235,0.3)] z-20">
              <Image
                src="/images/real-leveling/screenshot-03.png"
                alt="REAL LEVELING Daily Challenge Quests"
                fill
                sizes="270px"
                className="object-contain"
              />
            </div>

            <div className="hidden sm:block relative w-[180px] aspect-[9/17.8] rounded-[1.9rem] overflow-hidden border-2 border-cyan-400/25 bg-[#05051A] shadow-2xl translate-y-8 -ml-10 z-10">
              <Image
                src="/images/real-leveling/screenshot-06.png"
                alt="REAL LEVELING AI Coach Screen"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Right Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Quests, Challenges &amp; Multi-Stage Dungeons
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight">
              Every Daily Action Becomes a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Real-Life Quest.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              REAL LEVELING turns everyday workouts, hydration, deep work,
              mindfulness, and outdoor movement into structured quests and
              multi-stage challenges with immediate XP rewards.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {questPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-[#071024]/85 border border-white/10 hover:border-cyan-400/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <Icon className="w-5 h-5 text-cyan-300 shrink-0" />
                      <h3 className="text-base font-bold text-white font-heading leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-xs font-medium text-cyan-200">
              {[
                "Fitness +30 XP",
                "Hydration +20 XP",
                "Deep Work +30 XP",
                "Mindfulness +20 XP",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600/15 border border-cyan-400/25"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
