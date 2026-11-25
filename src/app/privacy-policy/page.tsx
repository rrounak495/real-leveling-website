import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | REAL LEVELING",
  description: "REAL LEVELING Privacy Policy — how we collect, use, and protect your personal information, including our use of Google AdMob advertising.",
  alternates: { canonical: "https://realleveling.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#03030A]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="prose prose-invert mx-auto prose-headings:font-heading prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
          <h1 className="text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">Privacy Policy</h1>
          <p className="text-muted-foreground mb-12 not-prose">
            Effective Date: November 25, 2026<br />
            Last Updated: November 25, 2026<br />
            Version: 4.0
          </p>

          <div className="space-y-10 text-white/80 leading-relaxed not-prose">

            <p>
              Welcome to <strong className="text-white">REAL LEVELING</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). REAL LEVELING is an independent gamified self-improvement platform operated by its founders, <strong className="text-white">Rounak Indal Rathod</strong> and <strong className="text-white">Sagar Jha</strong>, based in CBD Belapur, Maharashtra, India.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our Android mobile application (the &ldquo;App&rdquo;) and our website at <a href="https://realleveling.com" className="text-primary hover:underline">https://realleveling.com</a> (collectively, the &ldquo;Services&rdquo;).
            </p>
            <p>
              If you have any questions or concerns, please contact us at <strong className="text-white">rrounak495@gmail.com</strong> or <strong className="text-white">reallevling@gmail.com</strong>.
            </p>

            {/* Section 1 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">1. Information We Collect</h2>

              <h3 className="text-lg text-white font-semibold mb-2">1.1 Account Information</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li><strong className="text-white/90">Email &amp; Password:</strong> If you register directly, we collect your email address and a securely hashed password via Supabase Auth.</li>
                <li><strong className="text-white/90">Google Sign-In:</strong> If you use &ldquo;Continue with Google,&rdquo; we receive your name, email address, and profile picture URL from Google&apos;s OAuth service.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.2 Profile &amp; Preference Information</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li>Username, display name, gender, bio, country, and timezone.</li>
                <li>Fitness goal, experience level, training location preference, and available daily time.</li>
                <li>Optional body metrics (current weight, goal weight) — used only to personalise in-app missions; never shared publicly.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.3 Photos You Upload</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li>Profile picture (chosen from your gallery).</li>
                <li>Photos attached to social feed posts (from camera or gallery). We request camera/gallery access only at the moment you choose to add a photo — never in the background.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.4 App Activity &amp; Progression</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li>Your in-app progress: level, XP, coins, gems, diamonds, achievements, streaks, and inventory items.</li>
                <li>Missions and workout tasks you accept or complete. All fitness/workout data is <strong className="text-white/90">self-reported by you</strong> within the App — we do not access Google Fit, Apple Health, or any external health sensor.</li>
                <li>Boss battle participation, personal records, and reward history.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.5 Social Activity</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li>Friends, followers, and any users you block or report.</li>
                <li>Feed posts, comments, and reactions you create.</li>
                <li>Leaderboard rankings and rival pairings.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.6 Push Notification Token</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li>A device push token (via Expo Notifications), used solely to deliver notifications about your missions, achievements, and social activity.</li>
              </ul>

              <h3 className="text-lg text-white font-semibold mb-2">1.7 Advertising Data (Google AdMob)</h3>
              <p className="text-white/70 mb-2">
                The App integrates <strong className="text-white/90">Google AdMob</strong>, Google&apos;s advertising SDK. AdMob may collect the following data on our behalf to serve and measure advertisements:
              </p>
              <ul className="list-disc list-inside space-y-1 text-white/70 mb-4">
                <li><strong className="text-white/90">Advertising ID (GAID):</strong> Your device&apos;s resettable advertising identifier, used by Google to serve personalised or non-personalised advertisements and to measure ad performance.</li>
                <li><strong className="text-white/90">IP Address:</strong> Used for approximate geolocation to serve regionally relevant ads and for fraud prevention.</li>
                <li><strong className="text-white/90">Device &amp; App Information:</strong> Device model, OS version, app version, and interaction events (ad impressions, clicks) used for ad delivery and measurement.</li>
              </ul>
              <p className="text-white/70 mb-2">
                Where required by law (e.g., for users in the EEA, UK, Switzerland, or other regulated regions), the App uses the <strong className="text-white/90">Google User Messaging Platform (UMP) consent SDK</strong> to present a consent dialogue before serving personalised advertising. Users who decline personalised ads will receive non-personalised advertising only. Users may reset or limit the use of their advertising identifier at any time through their device&apos;s settings.
              </p>
              <p className="text-white/70">
                Google AdMob&apos;s data processing is governed by Google&apos;s own Privacy Policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://policies.google.com/privacy</a>. Our AdMob publisher ID is <strong className="text-white/90">pub-8333931204234127</strong>.
              </p>

              <h3 className="text-lg text-white font-semibold mb-2 mt-4">1.8 Support Communications</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70">
                <li>Any messages, subject lines, or category information you provide when you contact our support team.</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">2. Information We Do NOT Collect</h2>
              <p className="mb-2">We do <strong className="text-white">not</strong> collect:</p>
              <ul className="list-disc list-inside space-y-1 text-white/70">
                <li>Your precise GPS location.</li>
                <li>Data from Google Fit, Apple Health, or any third-party health/fitness platform.</li>
                <li>Payment or credit card information — in-app currency is earned through gameplay and is not currently purchasable with real money.</li>
                <li>Data through third-party analytics or crash-reporting SDKs — we do not currently use services such as Firebase Analytics, Crashlytics, or Sentry.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">3. How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-1 text-white/70">
                <li>Create and secure your account; keep you signed in.</li>
                <li>Operate core App features: generate missions, calculate XP/levels, and run boss battles.</li>
                <li>Display your public profile (username, avatar, level, posts) to other users where the App&apos;s social features are designed to be public.</li>
                <li>Deliver push notifications about your progress, social activity, or important updates.</li>
                <li>Serve in-app advertisements via Google AdMob (see Section 1.7).</li>
                <li>Respond to your support requests and fix bugs.</li>
                <li>Detect and prevent cheating, abuse, or violations of our Terms &amp; Conditions.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">4. Third-Party Services</h2>
              <div className="space-y-4">
                {[
                  {
                    name: "Supabase",
                    role: "Backend database, authentication, file storage, and Edge Functions.",
                    url: "https://supabase.com/privacy",
                  },
                  {
                    name: "Google AdMob",
                    role: "In-app advertising. May collect advertising identifiers and device information. See Section 1.7.",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Google (Sign-In)",
                    role: "OAuth authentication provider for 'Continue with Google' sign-in.",
                    url: "https://policies.google.com/privacy",
                  },
                  {
                    name: "Expo (Push Notifications)",
                    role: "Push notification delivery infrastructure.",
                    url: "https://expo.dev/privacy",
                  },
                ].map((svc) => (
                  <div key={svc.name} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <strong className="text-white">{svc.name}</strong>
                    <p className="text-sm text-white/60 mt-1">{svc.role}</p>
                    <a href={svc.url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm hover:underline mt-1 inline-block">
                      Privacy Policy →
                    </a>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-white/70">We do not sell your personal information to any third party.</p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">5. Data Storage &amp; Security</h2>
              <p className="text-white/70">
                Your data is stored in Supabase&apos;s managed PostgreSQL infrastructure. We apply Row-Level Security (RLS) policies to restrict data access strictly to the authenticated user. Passwords are never stored in plaintext — authentication is handled by Supabase Auth. File uploads (profile pictures, post images) are stored in Supabase Storage with access controls.
              </p>
              <p className="text-white/70 mt-3">
                While we implement industry-standard security measures, no system is entirely impenetrable. We encourage you to use a strong, unique password for your account.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">6. Data Retention</h2>
              <p className="text-white/70">
                We retain your information for as long as your account is active. If you delete your account, your data is permanently removed from our active database immediately (see Section 7). Encrypted infrastructure backups may be retained briefly in line with Supabase&apos;s standard disaster-recovery practices.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">7. Account Deletion</h2>
              <p className="text-white/70">
                You can permanently delete your account and all associated data at any time from within the App: go to <strong className="text-white">Settings → Delete Account</strong>. This action is irreversible and immediately removes your authentication record, profile, progression data, and social content from our active database.
              </p>
              <p className="text-white/70 mt-3">
                You may also request deletion by emailing <a href="mailto:reallevling@gmail.com" className="text-primary hover:underline">reallevling@gmail.com</a>.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">8. Children&apos;s Privacy</h2>
              <p className="text-white/70">
                REAL LEVELING is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us at <a href="mailto:rrounak495@gmail.com" className="text-primary hover:underline">rrounak495@gmail.com</a> and we will promptly delete it.
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">9. Your Rights</h2>
              <p className="text-white/70">
                Depending on your jurisdiction, you may have the right to access, correct, port, or delete your personal information. You can update most profile information directly within the App&apos;s settings. For other requests, contact us at <a href="mailto:rrounak495@gmail.com" className="text-primary hover:underline">rrounak495@gmail.com</a>.
              </p>
              <p className="text-white/70 mt-3">
                To opt out of personalised advertising, you can reset or limit your Advertising ID in your Android device settings: <strong className="text-white">Settings → Privacy → Ads</strong>.
              </p>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">10. Changes to This Policy</h2>
              <p className="text-white/70">
                We may update this Privacy Policy from time to time. If we make material changes, we will update the &ldquo;Last Updated&rdquo; date above and, where appropriate, notify you within the App or by email.
              </p>
            </section>

            {/* Section 11 */}
            <section>
              <h2 className="text-2xl text-white font-bold font-heading mb-4">11. Contact Us</h2>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <p className="text-white/70"><strong className="text-white">Privacy Enquiries:</strong> <a href="mailto:rrounak495@gmail.com" className="text-primary hover:underline">rrounak495@gmail.com</a></p>
                <p className="text-white/70"><strong className="text-white">General Support:</strong> <a href="mailto:reallevling@gmail.com" className="text-primary hover:underline">reallevling@gmail.com</a></p>
                <p className="text-white/70"><strong className="text-white">Location:</strong> CBD Belapur, Maharashtra, India</p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
