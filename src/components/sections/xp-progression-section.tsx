"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BarChart3, Shield, TrendingUp } from "lucide-react";

const progressionHighlights = [
  {
    icon: TrendingUp,
    title: "XP Rewards & Level Curves",
    description:
      "Earn XP from every daily challenge and quest board task, pushing your character level upward with transparent progress tracking.",
  },
  {
    icon: Award,
    title: "Hunter Ranks & Global Leaderboards",
    description:
      "Advance through verified Rank tiers — from R1 Starter and R2 Builder to R3 Grinder — and compare standing with friends or worldwide.",
  },
  {
    icon: Shield,
    title: "Skills & Attribute Development",
    description:
      "Develop Strength, Agility, Vitality, Discipline, and Focus as you complete physical, mental, and habit quests consistently.",
  },
  {
    icon: BarChart3,
    title: "Progress Captures & Performance Reports",
    description:
      "Track active streaks, monthly calendar completion percentages, Challenge Day milestones, and workout logs in clear daily reports.",
  },
];

export function XpProgressionSection() {
  return (
    <section
      id="progression"
      className="relative py-24 lg:py-32 bg-[#030712] border-y border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              XP, Attributes &amp; Rank System
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight">
              Rise Through the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Hunter Ranks.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Your consistency is quantified into Experience Points, rank
              tiers, Coins, Gems, and achievement milestones — turning real
              discipline into visible progression.
            </p>

            <div className="space-y-4 pt-2">
              {progressionHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-[#071024]/85 border border-white/10 hover:border-cyan-400/35 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-cyan-300" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white font-heading mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Real Play Store Ranks & Progress Screens */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center items-center relative"
          >
            <div className="relative flex items-center justify-center">
              <div className="relative w-[245px] sm:w-[275px] aspect-[9/16.2] rounded-[2.2rem] overflow-hidden border-[5px] border-[#0E1B3A] bg-[#05051A] shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_45px_rgba(37,99,235,0.3)] z-20">
                <Image
                  src="/images/real-leveling/screenshot-08.png"
                  alt="REAL LEVELING Global & Friends Ranks Leaderboard"
                  fill
                  sizes="275px"
                  className="object-contain"
                />
              </div>

              <div className="hidden sm:block relative w-[195px] aspect-[9/17.8] rounded-[2rem] overflow-hidden border-2 border-cyan-400/25 bg-[#05051A] shadow-2xl -ml-10 translate-y-10 z-10">
                <Image
                  src="/images/real-leveling/screenshot-05.png"
                  alt="REAL LEVELING Completed Daily Objectives"
                  fill
                  sizes="195px"
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
