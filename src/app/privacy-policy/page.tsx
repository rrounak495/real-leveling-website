import type { Metadata } from "next";
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Real Leveling Labs Privacy Policy covering LevoRun and REAL LEVELING — data practices, permissions, on-device storage, Supabase, and Google AdMob disclosures.",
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
            Effective Date: December 1, 2026
            <br />
            Last Updated: December 1, 2026
            <br />
            Version: 4.1
          </p>

          <div className="space-y-10 text-slate-300 leading-relaxed">
            <p>
              Welcome to <strong className="text-white">Real Leveling Labs</strong>{" "}
              (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), operated
              by founders <strong className="text-white">Rounak Indal Rathod</strong>{" "}
              and <strong className="text-white">Sagar Jha</strong>, based in CBD
              Belapur, Maharashtra, India.
            </p>
            <p>
              This Privacy Policy explains how we collect, process, store, and
              protect information across our mobile applications (
              <strong className="text-white">LevoRun</strong> and{" "}
              <strong className="text-white">REAL LEVELING</strong>,
              collectively the &ldquo;Apps&rdquo;) and our official website at{" "}
              <a
                href="https://realleveling.com"
                className="text-cyan-400 hover:underline"
              >
                https://realleveling.com
              </a>{" "}
              (collectively, the &ldquo;Services&rdquo;).
            </p>
            <p>
              If you have any questions or concerns, please contact us at{" "}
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
                1. Information Collected Across Our Services
              </h2>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.1 Account Information (REAL LEVELING)
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">Email &amp; Password:</strong>{" "}
                  If you register directly in REAL LEVELING, we collect your
                  email address and a securely hashed password via Supabase Auth.
                </li>
                <li>
                  <strong className="text-white">Google Sign-In:</strong> If you
                  choose &ldquo;Continue with Google,&rdquo; we receive your
                  name, email address, and profile picture URL from Google&apos;s
                  authentication service.
                </li>
                <li>
                  <strong className="text-white">LevoRun No-Account Mode:</strong>{" "}
                  LevoRun stores step counts, runs, tasks, and reminders locally
                  on your device and does not require account registration.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.2 Profile, Fitness &amp; Activity Information
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">LevoRun Activity &amp; Sensors:</strong>{" "}
                  With your permission, LevoRun accesses your device&apos;s
                  physical activity / pedometer sensor (step counter) and
                  foreground location (GPS) solely during active outdoor walks or
                  runs to compute distance, pace, route maps, and estimated
                  calories. These records remain stored locally on your device.
                </li>
                <li>
                  <strong className="text-white">LevoRun Tasks &amp; Reminders:</strong>{" "}
                  Task titles, scheduled dates, and notification/alarm reminder
                  preferences are stored locally on your device using Android
                  storage and notification/alarm schedulers.
                </li>
                <li>
                  <strong className="text-white">REAL LEVELING Profiles &amp; Progression:</strong>{" "}
                  Username, display name, bio, fitness preferences, optional
                  self-reported body metrics (weight/goal weight), XP, levels,
                  achievements, streaks, and social activity (posts, comments,
                  reactions, friend connections).
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.3 Photos &amp; Media You Upload (REAL LEVELING)
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  Profile avatar photos and social feed photos chosen explicitly
                  by you from your camera or gallery. Camera/gallery access is
                  requested only when you choose to attach an image.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.4 Push Notifications
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  REAL LEVELING uses a device push notification token (via Expo
                  Notifications) for mission and social alerts. LevoRun uses
                  local Android notifications and alarm reminders scheduled on
                  your device.
                </li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">
                1.5 Advertising Data (Google AdMob)
              </h3>
              <p className="text-slate-300 mb-2">
                Our Android app integrates{" "}
                <strong className="text-white">Google AdMob</strong> to display
                advertisements. AdMob may process the following data to serve,
                personalize (where consented), and measure ads:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300 mb-4">
                <li>
                  <strong className="text-white">Advertising ID (GAID):</strong>{" "}
                  Your device&apos;s resettable advertising identifier.
                </li>
                <li>
                  <strong className="text-white">IP Address:</strong> Used for
                  approximate region estimation and ad fraud prevention.
                </li>
                <li>
                  <strong className="text-white">Device &amp; Ad Interaction Data:</strong>{" "}
                  Device model, OS version, app version, ad impressions, and
                  taps.
                </li>
              </ul>
              <p className="text-slate-300 mb-2">
                Where required by law (e.g., EEA, UK, Switzerland), we integrate
                the{" "}
                <strong className="text-white">
                  Google User Messaging Platform (UMP) consent SDK
                </strong>{" "}
                to request ad consent before serving personalized ads. Users who
                decline receive non-personalized ads. You can reset or limit
                personalized ads anytime in Android{" "}
                <strong className="text-white">
                  Settings → Privacy → Ads
                </strong>
                .
              </p>
              <p className="text-slate-300">
                AdMob Publisher ID:{" "}
                <strong className="text-white">pub-8333931204234127</strong>.
                Google Privacy Policy:{" "}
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
                1.6 Support Communications
              </h3>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>
                  Information you voluntarily provide when contacting support
                  via email, WhatsApp, or our website contact form.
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
                  Deliver step tracking, GPS run tracking, XP/level progression,
                  and scheduled task reminders/alarms.
                </li>
                <li>
                  Authenticate accounts and synchronize cloud profiles in REAL
                  LEVELING.
                </li>
                <li>
                  Serve advertisements responsibly via Google AdMob.
                </li>
                <li>
                  Respond to user support inquiries, investigate bug reports,
                  and prevent abuse or cheating.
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
                    name: "Google AdMob & UMP SDK",
                    role: "In-app advertising and regional consent management.",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Supabase",
                    role: "Database, authentication, storage, and Edge Functions for REAL LEVELING.",
                    url: "https://supabase.com/privacy",
                  },
                  {
                    name: "Google Sign-In",
                    role: "OAuth authentication for REAL LEVELING.",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Expo Push Notifications",
                    role: "Push notification delivery for REAL LEVELING.",
                    url: "https://expo.dev/privacy",
                  },
                  {
                    name: "OpenStreetMap / Map Tile Providers",
                    role: "Map rendering during active GPS runs in LevoRun.",
                    url: "https://wiki.osmfoundation.org/wiki/Privacy_Policy",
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
                We do not directly sell your personal information. Third-party
                advertising partners such as Google AdMob process identifiers
                solely in accordance with their privacy policies and user
                consent choices.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                4. Data Storage, Security &amp; Retention
              </h2>
              <p className="text-slate-300">
                In LevoRun, workout, step, and task reminder records are stored
                locally on your device&apos;s protected app storage (Room &amp;
                DataStore). In REAL LEVELING, cloud account records are hosted
                on Supabase PostgreSQL protected by Row-Level Security (RLS)
                policies and TLS encryption in transit.
              </p>
              <p className="text-slate-300 mt-3">
                We retain account data for as long as your account remains
                active. Local LevoRun data remains on your device until you
                clear app storage or uninstall the app.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                5. User Rights &amp; Account Deletion
              </h2>
              <p className="text-slate-300">
                You may delete your REAL LEVELING account anytime inside the app
                under{" "}
                <strong className="text-white">
                  Settings → Delete Account
                </strong>{" "}
                or request deletion via{" "}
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
              <p className="text-slate-300 mt-3">
                For LevoRun, you can clear all local app data anytime via
                Android{" "}
                <strong className="text-white">
                  Settings → Apps → LevoRun → Storage → Clear Data
                </strong>{" "}
                or by uninstalling the app.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                6. Children&apos;s Privacy
              </h2>
              <p className="text-slate-300">
                Our Services are intended for general audiences aged 13 and
                above. We do not knowingly collect personal data from children
                under 13. If you believe a child under 13 has provided personal
                information, please contact{" "}
                <a
                  href={`mailto:${PRIVACY_EMAIL}`}
                  className="text-cyan-400 hover:underline"
                >
                  {PRIVACY_EMAIL}
                </a>{" "}
                so we can remove it.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">
                7. Changes to This Policy
              </h2>
              <p className="text-slate-300">
                We may update this Privacy Policy as our apps evolve. Material
                updates will revise the &ldquo;Last Updated&rdquo; date above and
                be communicated via the website or inside our apps.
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
