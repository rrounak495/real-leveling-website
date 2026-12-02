"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowUpRight } from "lucide-react";
import {
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaYoutube,
  FaGooglePlay,
} from "react-icons/fa6";
import { PLAY_STORE_URL, SUPPORT_EMAIL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-cyan-500/15 bg-[#030712] py-14 relative z-20 overflow-hidden pointer-events-auto">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Identity + Product Download */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-3 mb-4 group w-fit">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-black border border-cyan-400/30 shadow-[0_0_16px_rgba(37,99,235,0.3)]">
              <Image
                src="/logo.png"
                alt="Real Leveling Labs Official Logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg tracking-tight text-white leading-none">
                REAL LEVELING
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-cyan-400 font-semibold mt-1">
                LABS
              </span>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-5">
            Real Leveling Labs builds REAL LEVELING — the gamified
            self-improvement and fitness RPG experience that turns daily life
            into measurable progress.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600/15 border border-cyan-400/35 text-xs font-bold text-cyan-300 hover:bg-blue-600/30 hover:text-white transition-colors"
          >
            <FaGooglePlay className="w-3.5 h-3.5" />
            <span>DOWNLOAD REAL LEVELING</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            REAL LEVELING
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/#showcase" className="hover:text-cyan-300 transition-colors">
                App Showcase
              </Link>
            </li>
            <li>
              <Link href="/#quests" className="hover:text-cyan-300 transition-colors">
                Quests &amp; Dungeons
              </Link>
            </li>
            <li>
              <Link href="/#progression" className="hover:text-cyan-300 transition-colors">
                XP &amp; Ranks
              </Link>
            </li>
            <li>
              <Link href="/#reminders" className="hover:text-cyan-300 transition-colors">
                Smart Alarms &amp; Reminders
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-cyan-300 transition-colors">
                All Features
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Legal */}
        <div>
          <h4 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            Company &amp; Legal
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/about" className="hover:text-cyan-300 transition-colors">
                About Real Leveling Labs
              </Link>
            </li>
            <li>
              <Link href="/support" className="hover:text-cyan-300 transition-colors">
                Support &amp; Help
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-cyan-300 transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-cyan-300 transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/delete-account" className="hover:text-cyan-300 transition-colors">
                Account Deletion
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            Connect
          </h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" /> {SUPPORT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/real-leveling/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <FaLinkedin className="w-4 h-4 text-blue-400 shrink-0" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/reallevelingapp?utm_source=qr&igsh=M2Z5c2hqZ2dvbWpw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <FaInstagram className="w-4 h-4 text-blue-400 shrink-0" /> Instagram
              </a>
            </li>
            <li>
              <a
                href="https://x.com/reallevelinapp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <FaXTwitter className="w-4 h-4 text-blue-400 shrink-0" /> Twitter (X)
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/share/1BbVMQcc7v/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <FaFacebook className="w-4 h-4 text-blue-400 shrink-0" /> Facebook
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com/@reallevelingapp?si=O2BYPBymtShq9eae"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <FaYoutube className="w-4 h-4 text-blue-400 shrink-0" /> YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 pr-16 md:pr-20">
        <p>&copy; 2026 Real Leveling Labs. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-5">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
