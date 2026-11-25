import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features | REAL LEVELING",
  description: "Explore every feature inside REAL LEVELING — missions, XP progression, fitness tracking, leaderboards, boss battles, social feed, achievements, and more.",
  alternates: { canonical: "https://realleveling.com/features" },
};

const features = [
  {
    icon: "🎯",
    title: "Daily Missions",
    description:
      "Every day, the app generates a set of fitness and self-improvement missions tailored to your current level. Complete missions to earn XP and advance your character.",
    tags: ["Fitness", "Habit Building", "Daily"],
  },
  {
    icon: "⚡",
    title: "XP & Level System",
    description:
      "Every completed mission earns XP. Accumulate enough XP to level up your character — a core progression mechanic that reflects your real-world effort.",
    tags: ["Progression", "Gamification"],
  },
  {
    icon: "🏅",
    title: "Rank & Leaderboard",
    description:
      "Compete with other users across weekly and all-time leaderboards. Earn ranks based on your XP and mission completion rate.",
    tags: ["Social", "Competition"],
  },
  {
    icon: "💎",
    title: "Diamond Progression",
    description:
      "Diamonds are a secondary progression currency earned through consistent performance. They track your long-term dedication and unlock milestone rewards.",
    tags: ["Rewards", "Progression"],
  },
  {
    icon: "🔥",
    title: "Streaks",
    description:
      "Maintain consecutive days of mission completion to build and protect your streak. Streaks add an extra layer of motivation to keep your habits consistent.",
    tags: ["Habit Building", "Consistency"],
  },
  {
    icon: "👹",
    title: "Boss Battles",
    description:
      "Community-wide challenge events where all players collectively contribute XP to defeat a Boss. A social, time-limited event that encourages group participation.",
    tags: ["Social", "Events", "Competition"],
  },
  {
    icon: "👥",
    title: "Social Feed",
    description:
      "Share your progress, achievements, and workout updates with the REAL LEVELING community. React, comment, and cheer on other players.",
    tags: ["Social", "Community"],
  },
  {
    icon: "🏆",
    title: "Achievements",
    description:
      "Unlock milestone achievements for reaching specific XP thresholds, maintaining long streaks, completing boss battles, and other accomplishments.",
    tags: ["Progression", "Rewards"],
  },
  {
    icon: "👤",
    title: "Profile & Avatar",
    description:
      "Build and customize your player profile. Your avatar evolves as you level up, visually representing your progression journey.",
    tags: ["Personalization"],
  },
  {
    icon: "🤝",
    title: "Friends & Rivals",
    description:
      "Add friends, follow other players, and set rivals to compete against directly. Social accountability is a proven driver of real-world habit success.",
    tags: ["Social", "Competition"],
  },
  {
    icon: "🛡️",
    title: "Personal Records",
    description:
      "Track your personal bests across mission categories. The app logs your records to help you recognize progress and push for new highs.",
    tags: ["Tracking", "Progress"],
  },
  {
    icon: "🔔",
    title: "Push Notifications",
    description:
      "Receive timely reminders for your daily missions, achievement unlocks, friend activity, and boss battle events — all delivered privately to your device.",
    tags: ["Utility"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#03030A]">
      {/* Background gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
            What&apos;s Inside
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-white mb-6">
            App <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Features</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything currently live inside REAL LEVELING — built to make real-world self-improvement as compelling as your favourite game.
          </p>
          <p className="text-sm text-muted-foreground/60 mt-4">
            Currently available as a Closed Testing release on Google Play.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex flex-col p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/30 hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-sm"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{feature.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {feature.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20 p-12 rounded-3xl bg-white/[0.03] border border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-heading mb-4">
            Ready to Start Leveling?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join our waitlist and be the first to get access when REAL LEVELING goes public.
          </p>
          <a
            href="/#waitlist"
            className="inline-flex items-center justify-center px-10 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-[0_0_30px_rgba(34,197,94,0.35)]"
          >
            Join the Waitlist
          </a>
        </div>
      </div>
    </div>
  );
}
