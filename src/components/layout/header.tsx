"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PLAY_STORE_URL } from "@/lib/constants";

const navLinks = [
  { href: "/#showcase", label: "App Showcase" },
  { href: "/#quests", label: "Quests & Ranks" },
  { href: "/#reminders", label: "Smart Alarms" },
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#02040A]/85 backdrop-blur-xl border-b border-cyan-500/15">
      <div className="container mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-black border border-cyan-400/30 shadow-[0_0_20px_rgba(37,99,235,0.35)] group-hover:border-cyan-400/60 transition-colors">
            <Image
              src="/logo.png"
              alt="Real Leveling Labs Official Logo"
              fill
              sizes="44px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-white leading-none">
              REAL LEVELING
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-cyan-400 font-semibold mt-1 leading-none">
              LABS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-cyan-300 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button
            size="sm"
            asChild
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_20px_rgba(37,99,235,0.45)] font-bold px-4"
          >
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              DOWNLOAD REAL LEVELING <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>
          </Button>
        </div>

        {/* Mobile / Tablet hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile / Tablet menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-cyan-500/15 bg-[#030712]/95 backdrop-blur-2xl overflow-hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="container mx-auto px-4 py-5 flex flex-col gap-2"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-slate-200 hover:text-cyan-300 transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                size="default"
                asChild
                className="mt-3 w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-0 shadow-[0_0_20px_rgba(37,99,235,0.4)] font-bold"
              >
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                >
                  DOWNLOAD REAL LEVELING <ArrowUpRight className="w-4 h-4 ml-1" />
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
