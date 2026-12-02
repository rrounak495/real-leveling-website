import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#02040A] text-center px-4">
      <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-cyan-400/30 bg-blue-600/10 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300 mb-6">
        Error 404
      </div>
      <h1 className="text-5xl md:text-7xl font-black font-heading text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-lg text-slate-300 mb-8 max-w-md">
        The page you requested could not be found. Return to Real Leveling Labs
        to explore REAL LEVELING and our official Google Play release.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:opacity-95 transition-opacity shadow-[0_0_24px_rgba(37,99,235,0.4)]"
      >
        Return to Home
      </Link>
    </div>
  );
}
