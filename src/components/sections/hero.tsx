"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Trophy, Zap } from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { StoreBadges } from "@/components/ui/store-badges";
import { PLAY_STORE_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-[94vh] flex items-center justify-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24 bg-[#02040A]">
      {/* Background atmospheric glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[520px] h-[520px] bg-blue-600/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[8%] right-[8%] w-[480px] h-[480px] bg-cyan-500/15 rounded-full blur-[150px]" />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center max-w-7xl">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start"
        >
          {/* Company + Live Product Badge */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-400/35 bg-[#071024]/90 backdrop-blur-md text-xs font-semibold text-cyan-300 hover:border-cyan-400/70 hover:bg-[#0B1736] transition-all shadow-[0_0_24px_rgba(37,99,235,0.25)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <FaGooglePlay className="w-3 h-3 text-cyan-300" />
              <span className="uppercase tracking-[0.14em]">
                REAL LEVELING — Available Now on Google Play
              </span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-cyan-400/40 shadow-[0_0_20px_rgba(37,99,235,0.35)] shrink-0">
              <Image
                src="/images/real-leveling/app-icon.png"
                alt="REAL LEVELING App Icon"
                fill
                sizes="48px"
                className="object-contain"
                priority
              />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-400 font-bold">
                By Real Leveling Labs
              </p>
              <p className="text-sm font-semibold text-slate-300">
                Gamified Self-Improvement &amp; Fitness RPG
              </p>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.5rem] font-black font-heading tracking-tight leading-[1.04] text-white text-balance">
            LEVEL UP YOUR{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white">
              REAL LIFE.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl text-balance">
            Turn your daily goals, fitness, habits, and personal growth into an
            immersive RPG progression experience. Complete real-life quests, earn
            XP, develop your attributes, unlock achievements, and rise through
            the ranks.
          </p>

          {/* Google Play Download + iOS Coming Soon */}
          <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start gap-4 w-full sm:w-auto">
            <StoreBadges ctaLabel="DOWNLOAD REAL LEVELING" />
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-6 text-sm font-semibold bg-[#071024]/80 border-cyan-400/25 text-white hover:bg-[#0B1736] hover:border-cyan-400/50"
              asChild
            >
              <Link href="/#showcase">
                Explore App Screenshots <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="ghost"
              className="h-11 px-5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5"
              asChild
            >
              <Link href="/#about">About Real Leveling Labs</Link>
            </Button>
          </div>

          {/* Core RPG Pill Strip */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
            {[
              { icon: Sparkles, label: "Real-Life Quests" },
              { icon: Zap, label: "XP & Attributes" },
              { icon: Trophy, label: "Hunter Ranks" },
              { icon: ShieldCheck, label: "Smart Alarms & Reminders" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#071024] border border-white/10 text-xs font-medium text-slate-300"
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </motion.div>

        {/* Right Hero App Visual (Actual Play Store Screenshots) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          <div className="relative flex items-center justify-center w-full max-w-md">
            {/* Ambient Glow */}
            <div className="absolute inset-4 bg-gradient-to-tr from-blue-600/30 to-cyan-500/25 rounded-full blur-[90px] pointer-events-none" />

            {/* Secondary floating splash card (desktop/tablet) */}
            <div className="hidden sm:block absolute -left-8 bottom-8 w-44 aspect-[9/16] rounded-[1.75rem] overflow-hidden border-2 border-cyan-400/30 bg-[#05051A] shadow-[0_25px_60px_rgba(0,0,0,0.9)] -rotate-6 z-10">
              <Image
                src="/images/real-leveling/screenshot-01.png"
                alt="REAL LEVELING Welcome Screen"
                fill
                sizes="176px"
                className="object-contain"
              />
            </div>

            {/* Primary Phone Frame featuring actual Play Store screenshot */}
            <div className="relative w-[275px] sm:w-[300px] aspect-[9/18] rounded-[2.4rem] overflow-hidden border-[5px] border-[#0E1B3A] bg-[#05051A] shadow-[0_35px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(37,99,235,0.35)] z-20">
              <Image
                src="/images/real-leveling/screenshot-02.png"
                alt="REAL LEVELING Streak Tracker & Daily XP Progress"
                fill
                sizes="300px"
                className="object-contain"
                priority
              />
            </div>

            {/* Real Leveling Labs Company Seal */}
            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#071024]/95 border border-cyan-400/35 shadow-[0_12px_35px_rgba(0,0,0,0.75)] backdrop-blur-md absolute -right-4 top-6 z-30">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-black border border-white/10 shrink-0">
                <Image
                  src="/logo.png"
                  alt="Real Leveling Labs Logo"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
                  Official App
                </p>
                <p className="text-xs font-bold text-white">REAL LEVELING</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
