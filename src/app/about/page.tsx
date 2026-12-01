import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lightbulb, Target, TrendingUp, ArrowUpRight } from "lucide-react";
import { PLAY_STORE_URL, PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Real Leveling Labs",
  description:
    "Real Leveling Labs is a technology and product innovation company creating meaningful digital products for fitness, productivity, and everyday progress.",
  alternates: { canonical: "https://realleveling.com/about" },
};

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We explore modern mobile technologies and thoughtful product design to solve real everyday problems.",
  },
  {
    icon: Target,
    title: "Purpose",
    description:
      "Every product we ship is built with clear intent — helping people build better habits, stay organized, and achieve more.",
  },
  {
    icon: TrendingUp,
    title: "Progress",
    description:
      "We continuously refine and improve our digital products so users experience steady, measurable progress every day.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A] relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] bg-blue-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-6">
            Our Company
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Real Leveling Labs
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto text-balance">
            Building technology that moves you forward through practical,
            engaging, and user-focused digital products.
          </p>
        </div>

        <div className="space-y-12">
          {/* Mission & Brand Showcase */}
          <section className="grid md:grid-cols-12 gap-8 items-center bg-[#071024]/85 border border-cyan-400/20 rounded-3xl p-8 md:p-10 backdrop-blur-sm">
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-52 h-52 rounded-2xl overflow-hidden bg-black border border-cyan-400/30 shadow-[0_0_40px_rgba(37,99,235,0.28)]">
                <Image
                  src="/logo.png"
                  alt="Real Leveling Labs Official Logo"
                  fill
                  sizes="208px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                Who We Are
              </h2>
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
          </section>

          {/* Three Principles */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading text-center mb-8">
              Our Core Principles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-7 rounded-2xl bg-[#071024]/80 border border-white/10 hover:border-cyan-400/40 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-cyan-300" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-heading mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Genuine Product Lineup */}
          <section className="bg-[#071024]/80 border border-white/10 rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mb-6">
              Products &amp; Current Availability
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#02040A] border border-cyan-400/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white font-heading">
                    LevoRun
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-[11px] font-bold uppercase text-cyan-300">
                    LIVE • Android
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  Track daily steps, walking, running, distance, time, calorie
                  targets, XP &amp; levels, and stay organized with date-based
                  task reminders and alarms.
                </p>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                >
                  Download on Google Play <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="p-6 rounded-2xl bg-[#02040A] border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white font-heading">
                    REAL LEVELING
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-blue-600/15 border border-blue-400/35 text-[11px] font-bold uppercase text-blue-300">
                    Closed Testing
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  Our gamified self-improvement RPG application currently in
                  Google Play Closed Testing with missions, rank leaderboards,
                  achievements, and social progression.
                </p>
                <Link
                  href="/#waitlist"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors"
                >
                  Join Early Access Waitlist →
                </Link>
              </div>
            </div>
          </section>

          {/* Founders / Operations */}
          <section className="bg-[#071024]/80 border border-white/10 rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mb-4">
              Leadership &amp; Operations
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
              Real Leveling Labs is independently operated from CBD Belapur,
              Maharashtra, India.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: "Rounak Indal Rathod",
                  role: "Co-Founder",
                  email: PRIVACY_EMAIL,
                },
                {
                  name: "Sagar Jha",
                  role: "Co-Founder",
                  email: SUPPORT_EMAIL,
                },
              ].map((member) => (
                <div
                  key={member.name}
                  className="p-6 rounded-2xl bg-[#02040A] border border-white/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-cyan-400/30 flex items-center justify-center mb-4">
                    <span className="text-cyan-300 font-black text-lg font-heading">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">
                    {member.name}
                  </h3>
                  <p className="text-cyan-400 text-sm font-medium mb-2">
                    {member.role}
                  </p>
                  <a
                    href={`mailto:${member.email}`}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {member.email}
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-6">
            <p className="text-slate-400 mb-6 text-lg">
              Have questions or want to connect with our team?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:opacity-95 transition-opacity shadow-[0_0_24px_rgba(37,99,235,0.4)]"
              >
                Contact Us
              </Link>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border border-white/15 bg-[#071024] text-white font-semibold hover:border-cyan-400/40 transition-colors"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
