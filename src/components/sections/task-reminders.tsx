"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AlarmClock, BellRing, CalendarDays, PlusCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: PlusCircle,
    title: "Create your task or quest",
    description:
      "Add real-world goals — gym sessions, deep work blocks, or daily habits — directly onto your Quest Board with XP rewards.",
  },
  {
    step: "02",
    icon: CalendarDays,
    title: "Select a date & cadence",
    description:
      "Schedule one-time priorities, weekday routines, or recurring daily habits with clear personal notes.",
  },
  {
    step: "03",
    icon: AlarmClock,
    title: "Set a smart alarm or reminder",
    description:
      "Assign morning, evening, or exact clock times backed by persistent notifications and smart alarm alerts.",
  },
  {
    step: "04",
    icon: BellRing,
    title: "Stay consistent & earn XP",
    description:
      "Get alerted right on time, check off your task on the Quest Board, and claim instant XP toward your next level.",
  },
];

export function TaskReminderSection() {
  return (
    <section
      id="reminders"
      className="relative py-24 lg:py-32 bg-[#02040A] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-[520px] h-[520px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Real Play Store Quest Board Screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-[275px] sm:w-[300px] aspect-[9/17.8] rounded-[2.4rem] overflow-hidden border-[5px] border-[#0E1B3A] bg-[#05051A] shadow-[0_35px_90px_rgba(0,0,0,0.95),0_0_45px_rgba(37,99,235,0.3)]">
              <Image
                src="/images/real-leveling/screenshot-04.png"
                alt="REAL LEVELING Quest Board with Smart Alarms and Task Reminders"
                fill
                sizes="300px"
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Right Steps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Smart Alarms &amp; Task Reminders
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight">
              Never Miss a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Daily Quest.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Plan important tasks on the REAL LEVELING Quest Board, attach
              notes, select reminder dates and repeat schedules, and enable
              smart alarms so nothing slips through the cracks.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {steps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-[#071024]/85 border border-white/10 hover:border-cyan-400/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-cyan-300" />
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white font-heading mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
