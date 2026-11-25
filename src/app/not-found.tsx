import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | REAL LEVELING",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#03030A] text-center px-4">
      <div className="text-8xl mb-6">⚠️</div>
      <h1 className="text-5xl md:text-7xl font-black font-heading text-white mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-md">
        This page doesn&apos;t exist — but your leveling journey does.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(34,197,94,0.3)]"
      >
        Return to Home
      </Link>
    </div>
  );
}
