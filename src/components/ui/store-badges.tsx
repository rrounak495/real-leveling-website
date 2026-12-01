import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/constants";

interface StoreBadgesProps {
  compact?: boolean;
  ctaLabel?: string;
}

export function StoreBadges({
  compact = false,
  ctaLabel = "Download on Google Play",
}: StoreBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      {/* Official Google Play CTA */}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] hover:shadow-[0_0_36px_rgba(34,211,238,0.55)] transition-all duration-300 ${
          compact ? "px-4 py-2.5" : "px-5 py-3"
        }`}
      >
        <FaGooglePlay className="w-6 h-6 shrink-0 text-white" />
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
            Available Now
          </span>
          <span className="text-sm sm:text-base font-bold tracking-tight">
            {ctaLabel}
          </span>
        </div>
        <ArrowUpRight className="w-4 h-4 ml-0.5 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>

      {/* Coming Soon on the App Store (non-clickable status badge — no fake link) */}
      <div
        className={`inline-flex items-center gap-3 rounded-xl bg-[#071024]/90 border border-white/15 text-slate-300 ${
          compact ? "px-4 py-2.5" : "px-5 py-3"
        }`}
      >
        <FaApple className="w-6 h-6 shrink-0 text-slate-300" />
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-400">
            iOS Status
          </span>
          <span className="text-sm font-semibold text-white">
            Coming Soon on the App Store
          </span>
        </div>
      </div>
    </div>
  );
}
