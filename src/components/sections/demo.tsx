import { DemoCarousel } from "./demo-carousel";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { PLAY_STORE_URL } from "@/lib/constants";

const screenTexts: Record<string, { title: string; description: string }> = {
  "01-hunter-selection": {
    title: "Choose Your Profile",
    description:
      "Start your journey by selecting your character style and progression path.",
  },
  "02-goal-personalization": {
    title: "Personalize Your Goals",
    description:
      "Set your fitness focus and receive structured missions aligned with your targets.",
  },
  "03-fitness-level": {
    title: "Built Around Your Pace",
    description:
      "Your daily missions and activity goals scale cleanly as your consistency grows.",
  },
  "04-home-dashboard": {
    title: "Daily Command Center",
    description:
      "Track quests, earn XP, monitor streaks, and watch your progress every single day.",
  },
  "05-hunter-feed": {
    title: "Community Feed",
    description:
      "Share milestones, celebrate workouts, and stay motivated alongside other members.",
  },
};

export function Demo() {
  const imagesDir = path.join(process.cwd(), "public/images/app");
  let files: string[] = [];

  try {
    if (fs.existsSync(imagesDir)) {
      files = fs
        .readdirSync(imagesDir)
        .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
        .sort();
    }
  } catch (error) {
    console.error("Failed to read images directory", error);
  }

  const slides = files.map((file) => {
    const baseName = file.split(".").slice(0, -1).join(".");
    const textData = screenTexts[baseName] || {
      title: baseName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      description:
        "Experience structured habit tracking and personal growth.",
    };

    return {
      src: `/images/app/${file}`,
      title: textData.title,
      description: textData.description,
    };
  });

  return (
    <section
      id="demo"
      className="relative py-24 lg:py-32 overflow-hidden bg-[#030712] border-t border-white/5"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[720px] h-[720px] bg-blue-600/10 rounded-full blur-[160px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 flex flex-col items-center">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/25 bg-blue-600/10 text-cyan-300 w-fit mx-auto mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              Closed Testing Preview — REAL LEVELING
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading mb-6 tracking-tight text-white">
            Inside the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              REAL LEVELING
            </span>{" "}
            Ecosystem
          </h2>

          <p className="text-base sm:text-lg text-slate-300 text-balance leading-relaxed">
            Currently in Google Play Closed Testing — explore preview screens of
            our gamified personal progression experience while LevoRun is live
            today on Android.
          </p>
        </div>

        {slides.length > 0 && <DemoCarousel slides={slides} />}

        <div className="mt-16 text-center max-w-3xl mx-auto w-full">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#071024]/90 border border-cyan-400/25 shadow-[0_20px_80px_rgba(37,99,235,0.18)]">
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white mb-4">
              Start Moving Forward Today.
            </h3>
            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              Download LevoRun right now on Google Play, or join our early
              access list for upcoming Real Leveling Labs releases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="h-12 px-8 text-base font-bold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_24px_rgba(37,99,235,0.45)]"
                asChild
              >
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download LevoRun on Google Play{" "}
                  <ArrowUpRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base font-semibold bg-[#02040A] border-cyan-400/30 text-white hover:bg-[#0B1736]"
                asChild
              >
                <Link href="/features">See All Features</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
