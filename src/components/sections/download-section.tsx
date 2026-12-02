"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { StoreBadges } from "@/components/ui/store-badges";

export function DownloadSection() {
  return (
    <section
      id="download"
      className="relative py-24 lg:py-32 bg-[#02040A] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[420px] bg-blue-600/15 rounded-full blur-[160px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-gradient-to-b from-[#0A1633]/95 to-[#040916] border border-cyan-400/35 p-8 sm:p-12 md:p-14 text-center shadow-[0_30px_100px_rgba(37,99,235,0.28)]"
        >
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-white border-2 border-cyan-400/50 shadow-[0_0_32px_rgba(37,99,235,0.45)] mx-auto mb-6">
            <Image
              src="/images/real-leveling/app-icon.png"
              alt="REAL LEVELING Official App Icon"
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400 mb-3">
            Available Now on Google Play
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight mb-4">
            Start Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              REAL LEVELING
            </span>{" "}
            Journey Today
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Turn daily fitness, discipline, and personal goals into quests, XP,
            skills, and Hunter ranks. Download REAL LEVELING now on Android.
          </p>

          <div className="flex justify-center mb-8">
            <StoreBadges ctaLabel="DOWNLOAD REAL LEVELING" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-400">
            <Link href="/features" className="hover:text-cyan-300 transition-colors">
              Explore All Features
            </Link>
            <Link href="/support" className="hover:text-cyan-300 transition-colors">
              Support &amp; FAQ
            </Link>
            <Link href="/privacy-policy" className="hover:text-cyan-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
