import type { Metadata } from "next";
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for REAL LEVELING by Real Leveling Labs — data collection, permissions, Supabase authentication, AI Coach, Sentry, and Google AdMob disclosures.",
  alternates: { canonical: "https://realleveling.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="mx-auto">
          <h1 className="text-4xl md:text-5xl font-black font-heading mb-4 text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-400 mb-12 text-sm">
            Effective Date: December 2, 2026
            <br />
            Last Updated: December 2, 2026
            <br />
            Version: 4.2
          </p>

          <div className="space-y-10 text-slate-300 leading-relaxed">
            <p>
              Welcome to <strong className="text-white">REAL LEVELING</strong>,
              developed and operated by{" "}
              <strong className="text-white">Real Leveling Labs</strong>{" "}
              (founders <strong className="text-white">Rounak Indal Rathod</strong>{" "}
              and <strong className="text-white">Sagar Jha</strong>), based in CBD
              Belapur, Maharashtra, India.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, store, and
              protect your information when you use the{" "}
              <strong className="text-white">REAL LEVELING</strong> mobile
              application (package{" "}
              <code className="text-cyan-300">com.realleveling.app</code>) and
              our official website at{" "}
              <a
                href="https://realleveling.com"
                className="text-cyan-400 hover:underline"
              >
                https://realleveling.com
              </a>{" "}
              (collectively, the &ldquo;Services&rdquo;).
            </p>
            <p>
              If you have any questions or privacy requests, please contact us
              at{" "}
              <a
                href={`mailto:${PRIVACY_EMAIL}`}
                className="text-cyan-400 hover:underline font-semibold"
              >
                {PRIVACY_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-cyan-400 hover:underline font-semibold"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>

            {/* Section 1 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                1. Information We Collect
              </h2>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.1 Account &amp; Authentication Information
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">Email &amp; Password:</strong>{" "}
                  When registering directly, we collect your email address and a
                  securely hashed password managed through Supabase Auth.
                </li>
                <li>
                  <strong className="text-white">Google Sign-In:</strong> If you
                  choose &ldquo;Continue with Google,&rdquo; we receive your
                  name, email address, and profile image URL from Google OAuth.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.2 Profile, Progression &amp; Activity Information
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">Profile Data:</strong>{" "}
                  Username, display name, avatar selection, bio, fitness goals,
                  training preferences, and optional body metrics used solely to
                  personalize quests.
                </li>
                <li>
                  <strong className="text-white">RPG Progression &amp; Quests:</strong>{" "}
                  Levels, XP, Hunter rank tiers, Coins, Gems, streaks,
                  achievements, inventory items, Quest Board tasks, notes, and
                  completed missions.
                </li>
                <li>
                  <strong className="text-white">Activity &amp; Sensor Data:</strong>{" "}
                  With your permission (<code className="text-cyan-300">ACTIVITY_RECOGNITION</code>),
                  the App accesses on-device motion/step sensors to support
                  fitness quest tracking.
                </li>
                <li>
                  <strong className="text-white">Social Features:</strong>{" "}
                  Leaderboard standings (Global &amp; Friends), friend lists,
                  feed posts, comments, reactions, and block/report records.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.3 Photos You Upload
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  Custom profile avatar images and social feed photos selected
                  explicitly by you via the device photo picker. Access to
                  photos is requested only when you choose to upload an image.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.4 Notifications &amp; Smart Alarms
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  Push notification tokens (via Expo Notifications) and local
                  notification/alarm schedules (<code className="text-cyan-300">POST_NOTIFICATIONS</code>,{" "}
                  <code className="text-cyan-300">SET_ALARM</code>,{" "}
                  <code className="text-cyan-300">RECEIVE_BOOT_COMPLETED</code>)
                  so task reminders and smart alarms work reliably.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.5 AI Coach Interactions
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  Prompts and goal queries you enter into the REAL LEVELING
                  Coach are processed via Supabase Edge Functions and Google
                  Gemini to generate personalized guidance. Do not submit
                  sensitive medical or financial details to the Coach.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.6 Advertising Data (Google AdMob)
              </h3>
              <p className="text-slate-300 mb-2">
                REAL LEVELING integrates{" "}
                <strong className="text-white">Google AdMob</strong> (Publisher
                ID <strong className="text-white">pub-8333931204234127</strong>)
                via the Google Mobile Ads SDK. AdMob may process:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">Advertising ID (GAID):</strong>{" "}
                  Your device&apos;s resettable advertising identifier.
                </li>
                <li>
                  <strong className="text-white">IP Address &amp; Approximate Region:</strong>{" "}
                  Used for regional ad delivery and fraud prevention.
                </li>
                <li>
                  <strong className="text-white">Device &amp; Ad Events:</strong>{" "}
                  Device model, OS version, app version, ad impressions, and
                  interactions.
                </li>
              </ul>
              <p className="text-slate-300 mb-2">
                Where required by regional privacy laws, consent preferences are
                collected prior to serving personalized ads. You can reset or
                opt out of personalized ads anytime in Android{" "}
                <strong className="text-white">
                  Settings → Privacy → Ads
                </strong>
                . Google&apos;s Privacy Policy:{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  https://policies.google.com/privacy
                </a>
                .
              </p>

              <h3 className="text-lg text-white font-semibold mb-2 mt-4">
                1.7 Diagnostics &amp; Crash Reporting
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  REAL LEVELING uses <strong className="text-white">Sentry</strong>{" "}
                  (<code className="text-cyan-300">@sentry/react-native</code>)
                  to capture crash logs and diagnostic stack traces to keep the
                  app stable and fix bugs.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.8 Support Communications
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>
                  Support tickets created inside the App and messages sent via
                  email, WhatsApp, or our website contact form.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                2. How We Use Information
              </h2>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>
                  Authenticate accounts, sync RPG progression, and save Quest
                  Board tasks.
                </li>
                <li>
                  Operate leaderboards, streaks, achievements, and community
                  features.
                </li>
                <li>
                  Power AI Coach responses and deliver task notifications/smart
                  alarms.
                </li>
                <li>
                  Display ads via Google AdMob and monitor app stability via
                  Sentry.
                </li>
                <li>
                  Respond to support requests and enforce fair play rules.
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                3. Third-Party Services
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: "Supabase",
                    role: "PostgreSQL database, authentication, storage buckets, and Edge Functions.",
                    url: "https://supabase.com/privacy",
                  },
                  {
                    name: "Google AdMob",
                    role: "In-app advertising SDK (pub-8333931204234127).",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Google Sign-In & Gemini API",
                    role: "OAuth authentication and AI Coach language model processing.",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Expo Push Notifications",
                    role: "Push notification delivery infrastructure.",
                    url: "https://expo.dev/privacy",
                  },
                  {
                    name: "Sentry",
                    role: "Application crash reporting and error diagnostics.",
                    url: "https://sentry.io/privacy/",
                  },
                ].map((svc) => (
                  <div
                    key={svc.name}
                    className="p-4 rounded-xl bg-[#071024]/80 border border-white/10"
                  >
                    <strong className="text-white">{svc.name}</strong>
                    <p className="text-sm text-slate-400 mt-1">{svc.role}</p>
                    <a
                      href={svc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 text-sm hover:underline mt-1 inline-block"
                    >
                      Privacy Policy →
                    </a>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-slate-300">
                We do not sell your personal information directly to data
                brokers. Advertising partners such as Google AdMob process ad
                identifiers strictly according to their privacy terms and your
                consent choices.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                4. Data Storage, Security &amp; Retention
              </h2>
              <p className="text-slate-300">
                User accounts, progression metrics, and uploaded media are
                hosted in Supabase infrastructure secured by Row-Level Security
                (RLS) policies and HTTPS/TLS encryption in transit. Passwords
                are never stored in plaintext. Local task/alarm schedules and
                preferences are stored securely on-device via AsyncStorage /
                MMKV / SecureStore.
              </p>
              <p className="text-slate-300 mt-3">
                We retain account information while your account remains active
                and permanently purge active database and storage records upon
                account deletion.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                5. User Rights &amp; Account Deletion
              </h2>
              <p className="text-slate-300">
                You may access or update profile fields in-app, and permanently
                delete your account anytime under{" "}
                <strong className="text-white">
                  Profile → Settings → Danger Zone → Delete Account
                </strong>{" "}
                or by emailing{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-cyan-400 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                . Full instructions are published at{" "}
                <a
                  href="https://realleveling.com/delete-account"
                  className="text-cyan-400 hover:underline"
                >
                  https://realleveling.com/delete-account
                </a>
                .
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                6. Children&apos;s Privacy
              </h2>
              <p className="text-slate-300">
                REAL LEVELING is intended for users aged 13 and above. We do not
                knowingly collect personal information from children under 13.
                If you believe a child under 13 has provided personal data,
                please contact{" "}
                <a
                  href={`mailto:${PRIVACY_EMAIL}`}
                  className="text-cyan-400 hover:underline"
                >
                  {PRIVACY_EMAIL}
                </a>{" "}
                for prompt removal.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                7. Changes to This Policy
              </h2>
              <p className="text-slate-300">
                We may update this Privacy Policy periodically. Material updates
                will update the &ldquo;Last Updated&rdquo; date above and be
                communicated via the website or inside the App.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                8. Contact Us
              </h2>
              <div className="p-6 rounded-xl bg-[#071024]/85 border border-cyan-400/20 space-y-2">
                <p>
                  <strong className="text-white">Developer:</strong> Real
                  Leveling Labs
                </p>
                <p>
                  <strong className="text-white">Privacy Enquiries:</strong>{" "}
                  <a
                    href={`mailto:${PRIVACY_EMAIL}`}
                    className="text-cyan-400 hover:underline"
                  >
                    {PRIVACY_EMAIL}
                  </a>
                </p>
                <p>
                  <strong className="text-white">Support Email:</strong>{" "}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-cyan-400 hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </p>
                <p>
                  <strong className="text-white">Location:</strong> CBD Belapur,
                  Maharashtra, India
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
