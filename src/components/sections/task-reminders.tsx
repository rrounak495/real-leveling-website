"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  PlusCircle,
  CalendarDays,
  AlarmClock,
  BellRing,
  Check,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: PlusCircle,
    title: "Create a task.",
    description:
      "Add your workout, habit, or daily priority in seconds with a clean task title.",
    previewTitle: "Evening 5K Run & Stretch",
    previewTag: "Fitness Priority",
    previewTime: "Today",
  },
  {
    step: "02",
    icon: CalendarDays,
    title: "Select a date.",
    description:
      "Pick the exact calendar day when the task matters most so your schedule stays clear.",
    previewTitle: "Evening 5K Run & Stretch",
    previewTag: "Scheduled Date Selected",
    previewTime: "Mon, Dec 7",
  },
  {
    step: "03",
    icon: AlarmClock,
    title: "Set a reminder.",
    description:
      "Choose between a gentle notification or a dedicated alarm reminder at your target time.",
    previewTitle: "Evening 5K Run & Stretch",
    previewTag: "Notification + Alarm Active",
    previewTime: "6:30 PM",
  },
  {
    step: "04",
    icon: BellRing,
    title: "Receive a notification or alarm.",
    description:
      "Get alerted right on time so you stay consistent and never forget what needs to be done.",
    previewTitle: "Reminder Alert Triggered",
    previewTag: "Tap to Complete Task",
    previewTime: "Now • 6:30 PM",
  },
];

export function TaskReminderSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep];

  return (
    <section
      id="task-reminders"
      className="relative py-24 lg:py-32 bg-[#030712] border-y border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left 4-Step Walkthrough */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Task Reminder System
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight">
              Never Forget{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                What Matters.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Plan your important tasks, select a date, and schedule reminders.
              LevoRun helps you stay organized with notifications and alarm
              reminders so you never forget what needs to be done.
            </p>

            {/* 4 Interactive Steps */}
            <div className="space-y-3 pt-2">
              {steps.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0B1736] border-cyan-400/50 shadow-[0_0_24px_rgba(37,99,235,0.2)]"
                        : "bg-[#071024]/60 border-white/10 hover:border-cyan-400/25"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                          : "bg-white/5 text-cyan-300 border border-white/10"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-cyan-400">
                          Step {item.step}
                        </span>
                        <h3 className="text-base font-bold text-white font-heading">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Illustrative Mobile Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#0A1633] to-[#02040A] border border-cyan-400/30 p-6 sm:p-7 shadow-[0_30px_90px_rgba(37,99,235,0.25)]">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  Illustrative Feature Preview
                </span>
                <span className="px-2.5 py-1 rounded-full bg-blue-600/20 border border-cyan-400/30 text-[11px] font-semibold text-cyan-300">
                  Step {current.step} / 04
                </span>
              </div>

              {/* Simulated App UI Panel */}
              <div className="rounded-2xl bg-[#02040A] border border-white/10 p-5 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">
                      Task Planner
                    </p>
                    <h4 className="text-lg font-bold text-white font-heading mt-0.5">
                      {current.previewTitle}
                    </h4>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyan-300" />
                  </div>
                </div>

                {/* Date Picker Row */}
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { day: "Sat", num: "5" },
                    { day: "Sun", num: "6" },
                    { day: "Mon", num: "7", selected: activeStep >= 1 },
                    { day: "Tue", num: "8" },
                    { day: "Wed", num: "9" },
                  ].map((d) => (
                    <div
                      key={d.num}
                      className={`flex flex-col items-center py-2.5 rounded-xl border text-xs transition-all ${
                        d.selected
                          ? "bg-gradient-to-b from-blue-600 to-cyan-500 border-cyan-300 text-white font-bold shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                          : "bg-[#071024] border-white/10 text-slate-400"
                      }`}
                    >
                      <span className="text-[10px] opacity-80">{d.day}</span>
                      <span className="text-sm mt-0.5">{d.num}</span>
                    </div>
                  ))}
                </div>

                {/* Reminder Type Toggle */}
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className={`p-3 rounded-xl border text-xs transition-all ${
                      activeStep >= 2
                        ? "bg-blue-600/20 border-cyan-400/50 text-white"
                        : "bg-[#071024] border-white/10 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <BellRing className="w-4 h-4 text-cyan-300" />
                      <span>Notification</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {activeStep >= 2 ? "Enabled • 6:30 PM" : "Tap to schedule"}
                    </p>
                  </div>

                  <div
                    className={`p-3 rounded-xl border text-xs transition-all ${
                      activeStep >= 2
                        ? "bg-cyan-500/15 border-cyan-400/50 text-white"
                        : "bg-[#071024] border-white/10 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <AlarmClock className="w-4 h-4 text-cyan-300" />
                      <span>Alarm Alert</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {activeStep >= 2 ? "Active • Sound On" : "Optional alarm"}
                    </p>
                  </div>
                </div>

                {/* Alert Banner Preview */}
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    activeStep === 3
                      ? "bg-gradient-to-r from-blue-600/30 to-cyan-500/25 border-cyan-300/60 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                      : "bg-[#071024]/70 border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-cyan-300">
                      LevoRun Reminder
                    </span>
                    <span className="text-slate-400">{current.previewTime}</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {current.previewTag}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
