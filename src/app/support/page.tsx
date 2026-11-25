import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Support | REAL LEVELING",
  description: "Get help with REAL LEVELING. Find answers to common questions or contact our support team directly.",
  alternates: { canonical: "https://realleveling.com/support" },
};

const faqs = [
  {
    q: "How do I join the closed testing on Google Play?",
    a: "Join our waitlist at realleveling.com and we will notify you with a direct Google Play testing invite link when new slots open.",
  },
  {
    q: "How do I delete my account?",
    a: "You can permanently delete your account from inside the app by going to Settings → Delete Account. This action is irreversible and removes all your data immediately. You can also request deletion by emailing reallevling@gmail.com.",
  },
  {
    q: "What fitness data does the app collect?",
    a: "All fitness and workout data in REAL LEVELING is self-reported by you within the app. We do not connect to Google Fit, Apple Health, or any external health sensor. See our Privacy Policy for the full details.",
  },
  {
    q: "Is REAL LEVELING free?",
    a: "The app is currently free to use during the closed testing phase. In-app currency (coins, gems) is earned through gameplay activity and is not currently purchasable with real money.",
  },
  {
    q: "I found a bug. How do I report it?",
    a: "Email us at reallevling@gmail.com with a description of the issue, your device model, OS version, and steps to reproduce it. Screenshots are very helpful.",
  },
  {
    q: "Can I appeal a ban or account suspension?",
    a: "Yes. Email reallevling@gmail.com with your username and the reason you believe the action was made in error. We review all appeals.",
  },
  {
    q: "Is the app available on iOS?",
    a: "REAL LEVELING is currently Android-only. iOS availability is not confirmed at this time.",
  },
  {
    q: "How is XP calculated?",
    a: "XP is awarded for completing daily missions. The XP value of each mission reflects its difficulty and category. Streaks and boss battle contributions may award bonus XP.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#03030A]">
      {/* Background gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
            <span className="text-2xl">🛡️</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-heading tracking-tight text-white mb-4">
            Support
          </h1>
          <p className="text-lg text-muted-foreground">
            We&apos;re here to help. Find answers below or reach us directly.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/[0.08] transition-colors">
            <div className="mb-3">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <span className="text-xs text-white/60 font-semibold mb-1 uppercase tracking-widest">Support Email</span>
            <a href="mailto:reallevling@gmail.com" className="text-primary font-bold hover:underline text-base">
              reallevling@gmail.com
            </a>
          </div>

          <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/[0.08] transition-colors">
            <div className="mb-3">
              <FaWhatsapp className="w-8 h-8 text-green-400" />
            </div>
            <span className="text-xs text-white/60 font-semibold mb-1 uppercase tracking-widest">WhatsApp</span>
            <a
              href="https://wa.me/919309775855?text=Hi%20REAL%20LEVELING%20Team!%20I%20found%20your%20website%20and%20would%20like%20to%20know%20more%20about%20the%20app."
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 font-bold hover:underline text-base"
            >
              +91 9309775855
            </a>
          </div>
        </div>

        {/* Account Deletion Notice */}
        <div className="mb-12 p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5">
          <h2 className="font-bold text-amber-400 mb-2 font-heading">Account Deletion</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            To permanently delete your account and all associated data, go to <strong className="text-white">Settings → Delete Account</strong> inside the app. 
            Alternatively, email <a href="mailto:reallevling@gmail.com" className="text-amber-400 hover:underline">reallevling@gmail.com</a> with your username and the subject line &quot;Account Deletion Request&quot;.
          </p>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-white font-heading mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group border border-white/10 rounded-xl bg-white/[0.03] overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer text-white font-medium hover:bg-white/5 transition-colors list-none">
                  <span>{item.q}</span>
                  <span className="ml-4 text-primary transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Still need help */}
        <div className="mt-16 text-center p-8 rounded-2xl bg-white/[0.03] border border-white/10">
          <p className="text-white font-semibold mb-2">Still need help?</p>
          <p className="text-muted-foreground text-sm mb-6">
            Our team typically responds within 24–48 hours.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
