"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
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

const levorunFeatures = [
  {
    icon: Footprints,
    title: "Daily Step Tracking",
    description:
      "Track daily steps cleanly and build steady momentum with clear daily step rings.",
  },
  {
    icon: Route,
    title: "Walking & Running Tracking",
    description:
      "Record outdoor walking and running sessions with live pace, distance, and route mapping.",
  },
  {
    icon: Target,
    title: "Fitness Goals",
    description:
      "Set daily targets tailored to your routine and stay accountable every day.",
  },
  {
    icon: Flame,
    title: "Distance, Time & Calorie Targets",
    description:
      "Monitor distance covered, active minutes, and estimated calorie burn in real time.",
  },
  {
    icon: BarChart3,
    title: "Activity History & Statistics",
    description:
      "Review progress charts, personal records, and historical workout summaries at a glance.",
  },
  {
    icon: Zap,
    title: "XP & Level Progression",
    description:
      "Turn real-world movement into Experience Points, ranks, and achievement badges.",
  },
  {
    icon: CheckSquare,
    title: "Task Management",
    description:
      "Plan important daily tasks alongside your fitness habits in one unified workspace.",
  },
  {
    icon: CalendarClock,
    title: "Date-based Task Reminders",
    description:
      "Pick specific calendar dates and schedule structured reminders for upcoming priorities.",
  },
  {
    icon: BellRing,
    title: "Notifications and Alarm Reminders",
    description:
      "Receive timely push notifications and alarm alerts so critical tasks never slip.",
  },
];

const screenshots = [
  {
    src: "/images/levorun/02-run.png",
    label: "GPS Run Tracker",
    caption: "Live distance, active time, pace, calories & route tracking",
  },
  {
    src: "/images/levorun/03-dashboard.png",
    label: "Progress Dashboard",
    caption: "Overall level & multi-dimension fitness stat breakdown",
  },
  {
    src: "/images/levorun/04-progress.png",
    label: "XP & Badges",
    caption: "Lifetime XP milestones and unlockable achievement badges",
  },
  {
    src: "/images/levorun/01-home.png",
    label: "Daily Step Home",
    caption: "Daily step ring, XP progress bar, distance & calorie cards",
  },
];

export function LevoRunShowcase() {
  const [activeShot, setActiveShot] = useState(0);

  return (
    <section
      id="levorun"
      className="relative py-24 lg:py-32 bg-[#02040A] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-blue-600/12 rounded-full blur-[160px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Product Header + Screenshot Showcase */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Featured Product • LIVE
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#071024] border border-white/10 text-xs font-semibold text-slate-300">
                Android
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-cyan-400/35 bg-black shadow-[0_0_28px_rgba(37,99,235,0.4)] shrink-0">
                <Image
                  src="/images/levorun/levorun-icon.png"
                  alt="LevoRun App Icon"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight">
                  LevoRun
                </h2>
                <p className="text-sm font-semibold text-cyan-400 tracking-wide mt-0.5">
                  Walk. Run. Track Tasks. Level Up.
                </p>
              </div>
            </div>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              LevoRun helps you track your daily activity, walking, running,
              steps, and fitness progress. Build healthier habits, stay
              consistent, complete your goals, and level up every day.
            </p>

            <div className="pt-2">
              <StoreBadges ctaLabel="Download on Google Play" />
            </div>
          </motion.div>

          {/* Interactive Real App Screenshot Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[300px] aspect-[9/19.5] rounded-[2.75rem] border-[7px] border-[#0E1B3A] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(37,99,235,0.3)] overflow-hidden">
              <Image
                src={screenshots[activeShot].src}
                alt={`LevoRun App Screenshot — ${screenshots[activeShot].label}`}
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-xs sm:text-sm text-cyan-300 font-medium text-center">
              {screenshots[activeShot].caption}
            </p>

            {/* Screenshot Switcher Tabs */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeShot === idx
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_14px_rgba(37,99,235,0.45)]"
                      : "bg-[#071024] border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/30"
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 9 Core LevoRun Features Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2">
                Inside LevoRun
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Built for Daily Movement &amp; Focus
              </h3>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Everything you need to track steps, outdoor runs, fitness goals,
              and scheduled daily tasks in one streamlined Android app.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {levorunFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group p-6 rounded-2xl bg-[#071024]/75 border border-white/10 hover:border-cyan-400/40 hover:bg-[#0B1736]/90 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-cyan-400/25 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
