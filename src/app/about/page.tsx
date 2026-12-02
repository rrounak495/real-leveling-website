import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lightbulb, Target, TrendingUp, ArrowUpRight } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { PLAY_STORE_URL, PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Real Leveling Labs",
  description:
    "Real Leveling Labs is a technology and product innovation company behind REAL LEVELING — turning everyday fitness, habits, and personal growth into an RPG progression experience.",
  alternates: { canonical: "https://realleveling.com/about" },
};

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We explore modern mobile technologies, AI coaching, and interactive RPG design to craft meaningful digital experiences.",
  },
  {
    icon: Target,
    title: "Purpose",
    description:
      "Every feature in REAL LEVELING is built with clear intent — helping people build lasting habits, stay disciplined, and achieve more.",
  },
  {
    icon: TrendingUp,
    title: "Progress",
    description:
      "We continuously build, refine, and improve digital products that turn daily consistency into visible, rewarding progress.",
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
            Real Leveling Labs
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Real Leveling Labs
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto text-balance">
            The technology and product innovation company behind the REAL
            LEVELING mobile application.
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

          {/* Flagship Product Card — REAL LEVELING */}
          <section className="bg-gradient-to-b from-[#0A1633]/95 to-[#040916] border border-cyan-400/30 rounded-3xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-white border border-cyan-400/40 shrink-0">
                  <Image
                    src="/images/real-leveling/app-icon.png"
                    alt="REAL LEVELING App Icon"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <h2 className="text-2xl font-bold text-white font-heading">
                      REAL LEVELING
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-[11px] font-bold uppercase text-cyan-300">
                      Available Now on Google Play
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    Turn your daily goals, fitness, habits, and personal growth
                    into an immersive RPG progression experience. Complete
                    real-life quests, earn XP, develop your attributes, unlock
                    achievements, and rise through the ranks.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm hover:opacity-95 transition-opacity shadow-[0_0_24px_rgba(37,99,235,0.4)]"
                >
                  <FaGooglePlay className="w-4 h-4" />
                  <span>DOWNLOAD REAL LEVELING</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
                  <FaApple className="w-3.5 h-3.5" />
                  <span>Coming Soon on the App Store</span>
                </div>
              </div>
            </div>
          </section>

          {/* Leadership & Operations */}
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
              Have questions or want to connect with Real Leveling Labs?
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
