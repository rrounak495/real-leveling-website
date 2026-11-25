import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | REAL LEVELING",
  description: "Learn about REAL LEVELING — a gamified self-improvement platform built by Real Leveling Labs. Our mission, vision, and the team behind the app.",
  alternates: { canonical: "https://realleveling.com/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#03030A]">
      {/* Background gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-700/5 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
            Our Story
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">REAL LEVELING</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            We built the app we always wanted — one that makes self-improvement feel like an epic adventure.
          </p>
        </div>

        <div className="space-y-16">
          {/* Mission */}
          <section className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🎯</span>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">Our Mission</h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              REAL LEVELING exists to make building better habits genuinely engaging. We believe that the same dopamine mechanics that make video games compelling — XP systems, level progressions, challenges, leaderboards, and social accountability — can be applied to real-world self-improvement.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our mission is to give every person a structured, motivating system to improve their fitness, discipline, and daily habits — without gimmicks, fake numbers, or empty promises.
            </p>
          </section>

          {/* Product */}
          <section className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">📱</span>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">The Product</h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              REAL LEVELING is a mobile application that transforms daily fitness and habit-building into a gamified RPG progression experience. Users complete fitness missions, earn XP, level up their character, compete with friends on leaderboards, and battle against the community in Boss Battles.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { icon: "⚡", label: "XP & Levels" },
                { icon: "🏆", label: "Leaderboards" },
                { icon: "🔥", label: "Daily Streaks" },
                { icon: "👥", label: "Social Feed" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-sm font-semibold text-white/80">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Distribution */}
          <section className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🚀</span>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">Current Status</h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">
              REAL LEVELING is currently available as a Closed Testing release on Google Play. We are actively developing the app, gathering feedback from our early testers, and preparing for a wider public launch. Join our waitlist to be among the first notified when early access opens.
            </p>
          </section>

          {/* Team */}
          <section className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">👥</span>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">The Team</h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              REAL LEVELING is independently operated by its co-founders, based in CBD Belapur, Maharashtra, India. The project is developed under <strong className="text-white">Real Leveling Labs</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: "Rounak Indal Rathod",
                  role: "Co-Founder",
                  email: "rrounak495@gmail.com",
                },
                {
                  name: "Sagar Jha",
                  role: "Co-Founder",
                  email: "reallevling@gmail.com",
                },
              ].map((member) => (
                <div key={member.name} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mb-4">
                    <span className="text-primary font-black text-lg font-heading">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <a href={`mailto:${member.email}`} className="text-sm text-muted-foreground hover:text-white transition-colors">
                    {member.email}
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="text-center py-8">
            <p className="text-muted-foreground mb-6 text-lg">Have questions or want to partner with us?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                Contact Us
              </a>
              <a
                href="mailto:reallevling@gmail.com"
                className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                reallevling@gmail.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
