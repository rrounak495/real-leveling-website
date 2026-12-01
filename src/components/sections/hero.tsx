"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import { PLAY_STORE_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24 bg-[#02040A]">
      {/* Background atmospheric glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[12%] left-[12%] w-[520px] h-[520px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[460px] h-[460px] bg-cyan-500/15 rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start"
        >
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-400/30 bg-[#071024]/90 backdrop-blur-md text-xs font-semibold text-cyan-300 hover:border-cyan-400/60 hover:bg-[#0B1736] transition-all shadow-[0_0_24px_rgba(37,99,235,0.2)]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <FaGooglePlay className="w-3 h-3 text-cyan-300" />
            <span className="uppercase tracking-[0.14em]">
              LevoRun — Available Now on Google Play
            </span>
          </a>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-black font-heading tracking-tight leading-[1.06] text-white text-balance">
            Building Technology That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white">
              Moves You Forward.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl text-balance">
            Real Leveling Labs builds innovative digital products that help
            people improve their everyday lives through technology,
            productivity, fitness, and intelligent experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <Button
              size="lg"
              className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_28px_rgba(37,99,235,0.45)]"
              asChild
            >
              <Link href="/#products">
                Explore Our Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold bg-[#071024]/80 border-cyan-400/25 text-white hover:bg-[#0B1736] hover:border-cyan-400/50"
              asChild
            >
              <Link href="/#about">
                <Compass className="mr-2 h-4 w-4 text-cyan-400" /> About Us
              </Link>
            </Button>
          </div>

          {/* Core focus pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-4">
            {["Innovation", "Purpose", "Progress", "Fitness & Productivity"].map(
              (pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#071024] border border-white/10 text-xs font-medium text-slate-300"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  {pill}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Right Brand Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#0A1633]/90 to-[#02040A] border border-cyan-400/25 p-5 sm:p-6 shadow-[0_30px_90px_rgba(37,99,235,0.28)] backdrop-blur-xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-tr from-blue-600/20 via-transparent to-cyan-400/20 pointer-events-none" />

            {/* Exact Official Logo Showcase */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-black border border-white/10">
              <Image
                src="/logo.png"
                alt="Real Leveling Labs Official Logo"
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-contain"
                priority
              />
            </div>

            {/* Bottom Brand Meta Bar */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-400 font-semibold">
                  Flagship Release
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  LevoRun — Live on Android
                </p>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600/20 border border-cyan-400/35 text-xs font-semibold text-cyan-300 hover:bg-blue-600/35 hover:text-white transition-colors shrink-0"
              >
                <FaGooglePlay className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
