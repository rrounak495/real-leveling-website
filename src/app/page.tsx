import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { AvatarEvolution } from "@/components/sections/avatar-evolution";
import { Demo } from "@/components/sections/demo";
import { Waitlist } from "@/components/sections/waitlist";
import Link from "next/link";

const featureHighlights = [
  { icon: "🎯", title: "Daily Missions", desc: "Complete fitness and self-improvement missions every day to earn XP." },
  { icon: "⚡", title: "XP & Levels", desc: "Every completed mission pushes your character level forward." },
  { icon: "🏅", title: "Leaderboards", desc: "Compete with the community on weekly and all-time rankings." },
  { icon: "💎", title: "Diamond Progression", desc: "Long-term dedication tracked through a secondary progression system." },
  { icon: "🔥", title: "Streaks", desc: "Build momentum with daily streaks that reward consistency." },
  { icon: "👹", title: "Boss Battles", desc: "Community-wide events where players collectively defeat a boss." },
  { icon: "👥", title: "Social Feed", desc: "Share progress and cheer on friends inside the app." },
  { icon: "🏆", title: "Achievements", desc: "Unlock milestone rewards for real-world accomplishments." },
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <HowItWorks />

      {/* Features anchor section */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-5">
              What&apos;s Inside
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
              Built for Real Progress
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every feature in REAL LEVELING is designed to make self-improvement feel like a game — because it should be.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {featureHighlights.map((f) => (
              <div
                key={f.title}
                className="flex flex-col p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <span className="text-3xl mb-3">{f.icon}</span>
                <h3 className="font-bold text-white font-heading mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 bg-primary/10 text-primary font-semibold text-sm hover:bg-primary/20 transition-colors"
            >
              See All Features →
            </Link>
          </div>
        </div>
      </section>

      <AvatarEvolution />
      <Demo />
      <Waitlist />
    </main>
  );
}
