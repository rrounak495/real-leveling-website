"use client";

import { motion } from "framer-motion";
import { Lightbulb, Target, TrendingUp } from "lucide-react";

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring modern mobile engineering, intelligent workflows, and clean design to craft meaningful digital experiences.",
  },
  {
    icon: Target,
    title: "Purpose",
    description:
      "Every feature is designed to solve real problems, strengthen daily discipline, and support practical personal growth.",
  },
  {
    icon: TrendingUp,
    title: "Progress",
    description:
      "We continuously build, refine, and improve products that help people stay consistent and move forward every day.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-28 bg-[#030712] border-y border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[480px] h-[480px] bg-blue-600/10 rounded-full blur-[130px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              About Real Leveling Labs
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight">
              Technology Built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Everyday Growth.
              </span>
            </h2>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              <p>
                Real Leveling Labs is a technology and product innovation
                company focused on creating meaningful digital experiences. We
                believe technology should solve real problems, improve everyday
                experiences, and help people achieve more.
              </p>
              <p>
                From fitness and personal growth to productivity and intelligent
                digital solutions, our goal is to develop practical, engaging,
                and user-focused products.
              </p>
              <p>
                We continuously explore, build, and improve digital products
                that make everyday life better.
              </p>
            </div>
          </motion.div>

          {/* Three Principles */}
          <div className="lg:col-span-6 grid gap-5">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex gap-5 items-start p-6 rounded-2xl bg-[#071024]/85 border border-cyan-400/15 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/30 to-cyan-500/20 border border-cyan-400/30 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
