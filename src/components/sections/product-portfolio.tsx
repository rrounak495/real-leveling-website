"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { PLAY_STORE_URL } from "@/lib/constants";

export function ProductPortfolio() {
  return (
    <section
      id="products"
      className="relative py-24 lg:py-32 bg-[#02040A] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] bg-blue-600/10 rounded-full blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 mb-5">
            Product Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight mb-4">
            Our Products
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Practical, purposeful digital applications designed and built by Real
            Leveling Labs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: LevoRun — LIVE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-b from-[#0A1633]/95 to-[#040916] border border-cyan-400/35 shadow-[0_20px_60px_rgba(37,99,235,0.22)]"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-black border border-cyan-400/30 shrink-0">
                    <Image
                      src="/images/levorun/levorun-icon.png"
                      alt="LevoRun Icon"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-heading text-white">
                      LevoRun
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Platform: Android • iOS Coming Soon
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/45 text-xs font-bold uppercase tracking-wider text-cyan-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  LIVE
                </span>
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                LevoRun helps you track your daily activity, walking, running,
                steps, and fitness progress — alongside date-based task
                management, notifications, and alarm reminders so you stay
                consistent every day.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Daily Steps",
                  "Walking & Running",
                  "XP & Levels",
                  "Task Reminders & Alarms",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-blue-600/15 border border-cyan-400/20 text-xs font-medium text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <Button
                size="lg"
                className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 font-bold shadow-[0_0_24px_rgba(37,99,235,0.4)]"
                asChild
              >
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGooglePlay className="w-4 h-4 mr-2" />
                  Download Now
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </a>
              </Button>
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                <FaApple className="w-4 h-4 text-slate-300" />
                <span>Coming Soon on the App Store</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: REAL LEVELING — Closed Testing / In Active Development */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between p-8 rounded-3xl bg-[#071024]/75 border border-white/15 hover:border-cyan-400/30 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-black border border-white/15 shrink-0">
                    <Image
                      src="/logo.png"
                      alt="Real Leveling Labs Icon"
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-heading text-white">
                      REAL LEVELING
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Platform: Android
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/15 border border-blue-400/35 text-xs font-bold uppercase tracking-wider text-blue-300 shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  Closed Testing
                </span>
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Our gamified self-improvement RPG application currently in
                Google Play Closed Testing — featuring daily quests, character
                leveling, rank leaderboards, achievements, and community social
                features.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Daily Quests",
                  "Rank Leaderboards",
                  "Community Feed",
                  "Achievements",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <Button
                size="lg"
                variant="outline"
                className="flex-1 bg-[#02040A] border-cyan-400/30 text-white hover:bg-[#0B1736] hover:border-cyan-400/60"
                asChild
              >
                <Link href="/#waitlist">
                  Join Early Access Waitlist{" "}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-slate-300 hover:text-white hover:bg-white/5"
                asChild
              >
                <Link href="/features">Explore Features</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
