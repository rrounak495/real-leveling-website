import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { FaWhatsapp, FaGooglePlay } from "react-icons/fa6";
import { PLAY_STORE_URL, SUPPORT_EMAIL, WHATSAPP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Support & Help",
  description:
    "Get help with REAL LEVELING by Real Leveling Labs. View FAQs, Quest Board & alarm tips, account deletion instructions, and verified support contact channels.",
  alternates: { canonical: "https://realleveling.com/support" },
};

const faqs = [
  {
    q: "Where can I download REAL LEVELING?",
    a: "REAL LEVELING is live on Google Play for Android devices at play.google.com/store/apps/details?id=com.realleveling.app. iOS availability is coming soon on the App Store.",
  },
  {
    q: "How do Smart Alarms and Task Reminders work?",
    a: "Open the Tasks tab (Quest Board), create a task with your notes, pick your schedule (Once, Weekdays, or Daily), and set a reminder time or smart alarm so you get alerted on time and earn XP upon completion.",
  },
  {
    q: "How do XP, Levels, and Hunter Ranks work?",
    a: "Completing daily missions (Fitness, Hydration, Deep Work, Mindfulness) and Quest Board tasks earns XP. As your total XP rises, your Level increases and you climb rank tiers (such as R1 Starter, R2 Builder, and R3 Grinder) on Global and Friends leaderboards.",
  },
  {
    q: "How do I delete my account or personal data?",
    a: "Inside the REAL LEVELING app, go to Profile → Settings → Danger Zone → Delete Account for instant deletion, or email reallevling@gmail.com from your registered email. Full instructions are on realleveling.com/delete-account.",
  },
  {
    q: "How do I report a bug or submit support feedback?",
    a: "You can create a support ticket directly inside the app under Profile → Settings → Support, or email reallevling@gmail.com with a description of the issue, your device model, Android version, and screenshots.",
  },
  {
    q: "Where can I review the Privacy Policy and Terms & Conditions?",
    a: "Our public Privacy Policy is available without login at realleveling.com/privacy-policy and our Terms & Conditions at realleveling.com/terms.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A] relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600/15 border border-cyan-400/30 mb-6 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
            <ShieldCheck className="w-8 h-8 text-cyan-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-heading tracking-tight text-white mb-4">
            Support &amp; Help
          </h1>
          <p className="text-lg text-slate-300">
            Official support channels for REAL LEVELING by Real Leveling Labs.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-[#071024]/85 hover:border-cyan-400/40 transition-colors">
            <Mail className="w-8 h-8 text-cyan-300 mb-3" />
            <span className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">
              Support Email
            </span>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-cyan-300 font-bold hover:text-white hover:underline text-base"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-[#071024]/85 hover:border-cyan-400/40 transition-colors">
            <FaWhatsapp className="w-8 h-8 text-cyan-300 mb-3" />
            <span className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">
              WhatsApp Support
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 font-bold hover:text-white hover:underline text-base"
            >
              +91 9309775855
            </a>
          </div>
        </div>

        {/* Play Store Card */}
        <div className="mb-8 p-6 rounded-2xl border border-cyan-400/30 bg-blue-600/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-white font-heading text-lg">
              Download REAL LEVELING on Android
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Get the latest release directly from Google Play Store.
            </p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold shrink-0"
          >
            <FaGooglePlay className="w-4 h-4" />
            DOWNLOAD REAL LEVELING
          </a>
        </div>

        {/* Account Deletion Notice */}
        <div className="mb-12 p-6 rounded-2xl border border-cyan-400/20 bg-[#071024]/80">
          <h2 className="font-bold text-cyan-300 mb-2 font-heading">
            Account &amp; Data Deletion
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Inside REAL LEVELING, go to{" "}
            <strong className="text-white">
              Profile → Settings → Danger Zone → Delete Account
            </strong>
            . You can also view full deletion instructions on our{" "}
            <Link
              href="/delete-account"
              className="text-cyan-300 hover:underline font-medium"
            >
              Account Deletion page
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-cyan-300 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-white font-heading mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group border border-white/10 rounded-xl bg-[#071024]/70 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer text-white font-medium hover:bg-white/5 transition-colors list-none">
                  <span>{item.q}</span>
                  <span className="ml-4 text-cyan-300 transition-transform group-open:rotate-45 shrink-0">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-slate-300 text-sm leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-14 text-center p-8 rounded-2xl bg-[#071024]/80 border border-white/10">
          <p className="text-white font-semibold mb-2 text-lg">
            Need direct assistance?
          </p>
          <p className="text-slate-400 text-sm mb-6">
            Reach out via our contact page or email and our team will assist
            you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:opacity-95 transition-opacity shadow-[0_0_20px_rgba(37,99,235,0.35)]"
          >
            Go to Contact Page
          </Link>
        </div>
      </div>
    </div>
  );
}
