"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ChevronLeft,
  ChevronRight,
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
} from "lucide-react";
import { Button } from "@/components/ui/button";

const playStoreSlides = [
  {
    src: "/images/real-leveling/screenshot-01.png",
    tab: "Welcome",
    title: "REAL LEVELING",
    description:
      "Turn daily challenges into real-life progress — built by Real Leveling Labs.",
  },
  {
    src: "/images/real-leveling/screenshot-02.png",
    tab: "Streak & XP",
    title: "Streak Tracker & Today's Progress",
    description:
      "Monitor active streaks on the monthly calendar, Challenge Day progress, Total XP, and level bar.",
  },
  {
    src: "/images/real-leveling/screenshot-03.png",
    tab: "Daily Challenges",
    title: "Daily Quests & Challenges",
    description:
      "Complete Fitness (+30 XP), Hydration (+20 XP), Deep Work (+30 XP), and Mindfulness (+20 XP) challenges.",
  },
  {
    src: "/images/real-leveling/screenshot-04.png",
    tab: "Quest Board",
    title: "Quest Board & Task Reminders",
    description:
      "Plan personal tasks with custom schedules (Once, Weekdays, Daily), alarm reminders, notes, and XP rewards.",
  },
  {
    src: "/images/real-leveling/screenshot-05.png",
    tab: "Completed",
    title: "100% Daily Completion",
    description:
      "Track completed tasks and missions with instant XP earned and full daily accountability.",
  },
  {
    src: "/images/real-leveling/screenshot-06.png",
    tab: "AI Coach",
    title: "REAL LEVELING Coach",
    description:
      "Get personalized daily guidance tailored to Career, Health, Skills, and Life routines.",
  },
  {
    src: "/images/real-leveling/screenshot-07.png",
    tab: "Coach Chat",
    title: "90-Day Action Strategist",
    description:
      "Break ambitious long-term goals into focused daily steps with your personal RPG strategist.",
  },
  {
    src: "/images/real-leveling/screenshot-08.png",
    tab: "Ranks",
    title: "Global & Friends Ranks",
    description:
      "Compete on Global and Friends leaderboards, earn Coins & Gems, and climb from R1 Starter upward.",
  },
];

const coreFeatures = [
  {
    icon: Swords,
    title: "Real-Life Quests & Daily Missions",
    description:
      "Structured daily missions across fitness, hydration, deep work, and mindfulness alongside your own custom tasks.",
  },
  {
    icon: Zap,
    title: "XP Rewards & Level Progression",
    description:
      "Every completed quest and task earns XP to fill your level progress bar and advance your character.",
  },
  {
    icon: Trophy,
    title: "Hunter Ranks & Achievements",
    description:
      "Climb global and friend rank tiers (R1 Starter, R2 Builder, R3 Grinder and beyond) and unlock milestone badges.",
  },
  {
    icon: Compass,
    title: "Fitness, Combat & Custom Paths",
    description:
      "Choose training paths aligned with your personal goals — from strength and conditioning to custom discipline tracks.",
  },
  {
    icon: Layers,
    title: "Multi-Stage Dungeons & Challenges",
    description:
      "Take on structured multi-day challenges and collective boss events that push your consistency further.",
  },
  {
    icon: TrendingUp,
    title: "Skills & Attribute Development",
    description:
      "Build measurable real-world attributes including Strength, Agility, Vitality, Discipline, and Focus.",
  },
  {
    icon: Route,
    title: "Walking, Running & Cycling Quests",
    description:
      "Track active cardio movement and outdoor GPS activity quests to convert physical distance into RPG progress.",
  },
  {
    icon: BarChart3,
    title: "Progress Captures & Reports",
    description:
      "Review daily completion rates, active streak calendars, personal records, and historical performance summaries.",
  },
  {
    icon: AlarmClock,
    title: "Smart Alarms & Task Reminders",
    description:
      "Schedule date-based reminders, recurring weekday/daily routines, and smart alarms so important quests never slip.",
  },
  {
    icon: Sparkles,
    title: "Personal Growth & Habit Tracking",
    description:
      "Combine habit consistency with Coach guidance across Career, Health, Skills, and everyday Life.",
  },
];

export function RealLevelingShowcase() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 4500, stopOnInteraction: true, stopOnMouseEnter: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );
  const scrollTo = useCallback(
    (idx: number) => emblaApi && emblaApi.scrollTo(idx),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="showcase"
      className="relative py-24 lg:py-32 bg-[#030712] border-y border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[820px] h-[520px] bg-blue-600/12 rounded-full blur-[160px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-blue-600/10 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
            Official Google Play Screenshots
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight mb-4">
            Inside{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              REAL LEVELING
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Explore real screenshots directly from the REAL LEVELING Google Play
            listing — from daily quests and streak calendars to Coach chat and
            global ranks.
          </p>
        </div>

        {/* Screenshot Pill Switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {playStoreSlides.map((slide, idx) => (
            <button
              key={slide.tab}
              type="button"
              onClick={() => scrollTo(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedIndex === idx
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_18px_rgba(37,99,235,0.45)]"
                  : "bg-[#071024] border border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {slide.tab}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto mb-24">
          <div className="overflow-hidden py-6" ref={emblaRef}>
            <div className="flex touch-pan-y items-center">
              {playStoreSlides.map((slide, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <div
                    key={slide.src}
                    className="flex-[0_0_82%] sm:flex-[0_0_46%] md:flex-[0_0_34%] lg:flex-[0_0_28%] min-w-0 px-3 flex flex-col items-center transition-all duration-500"
                  >
                    <div
                      onClick={() => scrollTo(idx)}
                      className={`relative w-full aspect-[9/17.8] rounded-[2rem] overflow-hidden border-2 bg-[#05051A] cursor-pointer transition-all duration-500 ${
                        isActive
                          ? "scale-100 opacity-100 border-cyan-400/60 shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_36px_rgba(37,99,235,0.35)]"
                          : "scale-90 opacity-50 border-white/10 hover:opacity-75"
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={`REAL LEVELING Play Store Screenshot: ${slide.title}`}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 320px"
                        className="object-contain"
                        priority={idx < 3}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Slide Caption + Controls */}
          <div className="mt-6 flex flex-col items-center text-center gap-4">
            <div className="max-w-lg px-4">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                {playStoreSlides[selectedIndex].title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 mt-1.5">
                {playStoreSlides[selectedIndex].description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={scrollPrev}
                aria-label="Previous screenshot"
                className="w-11 h-11 rounded-full bg-[#071024] border-cyan-400/30 text-white hover:bg-blue-600/20 hover:border-cyan-400"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <span className="text-xs font-mono text-slate-400 px-2">
                {selectedIndex + 1} / {playStoreSlides.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={scrollNext}
                aria-label="Next screenshot"
                className="w-11 h-11 rounded-full bg-[#071024] border-cyan-400/30 text-white hover:bg-blue-600/20 hover:border-cyan-400"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* 10 Confirmed Feature Cards */}
        <div id="features">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2">
              Core RPG System
            </p>
            <h3 className="text-2xl sm:text-4xl font-black font-heading text-white">
              Everything Built to Level You Up
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {coreFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-5 rounded-2xl bg-[#071024]/85 border border-white/10 hover:border-cyan-400/45 hover:bg-[#0B1736] transition-all duration-300 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h4 className="text-base font-bold font-heading text-white mb-2 leading-snug">
                    {feature.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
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
