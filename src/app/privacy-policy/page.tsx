import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "REAL LEVELING Privacy Policy",
  description: "Learn how REAL LEVELING collects, stores, and protects your information.",
  alternates: {
    canonical: "https://realleveling.com/privacy",
  },
};

export const revalidate = 3600;

export default async function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#03030A]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="prose prose-invert prose-indigo mx-auto prose-headings:font-heading prose-headings:font-bold prose-a:text-primary">
          <h1 className="text-4xl md:text-5xl font-black mb-8 text-white tracking-tight">Privacy Policy</h1>
          <p className="text-muted-foreground mb-12">
            Effective Date: October 26, 2026<br />
            Last Updated: October 26, 2026<br />
            Version: 3.0
          </p>
          
          <div className="space-y-8 text-white/80 leading-relaxed">
            <p>
              Welcome to <strong>REAL LEVELING</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). REAL LEVELING is an independent gamified fitness and personal progression platform operated by its founders, <strong>Rounak Indal Rathod</strong> and <strong>Sagar Jha</strong>, based in CBD Belapur, Maharashtra, India.
            </p>
            <p>
              We are committed to respecting your privacy, protecting your personal data, and providing complete transparency regarding how your information is collected, processed, stored, and protected. This Privacy Policy governs your use of the REAL LEVELING mobile application (the &ldquo;App&rdquo;), our official website located at <a href="https://realleveling.com" className="text-indigo-400 hover:underline">https://realleveling.com</a>, and related online services (collectively, the &ldquo;Services&rdquo;).
            </p>
            <p>
              If you have any questions or concerns about this policy, please contact us at <strong>rrounak495@gmail.com</strong> or <strong>reallevling@gmail.com</strong>.
            </p>

            <section>
              <h2 className="text-2xl text-white mb-4">1. Introduction & Overview</h2>
              <p>
                REAL LEVELING transforms daily fitness, habit building, and productivity into an immersive RPG progression system. To deliver personalized workouts, dynamic AI coaching, and tamper-resistant RPG leveling, we process specific categories of data with strict architectural boundaries.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl text-white mt-6 mb-2">2.1 Account & Authentication Information</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Direct Registration:</strong> If you register directly with an email address and password, we collect your email address and securely salted and hashed credentials (bcrypt) managed through our cloud authentication service.</li>
                <li><strong>Google Sign-In:</strong> If you choose &ldquo;Continue with Google,&rdquo; we receive your verified email address, display name, and profile picture URL via Google OAuth. We never receive or store your Google account password.</li>
                <li><strong>Secure Session Persistence:</strong> On mobile devices, authentication session tokens are stored using encrypted secure storage (<code>expo-secure-store</code>) integrated with the Android Keystore system (utilizing hardware-backed TEE or StrongBox Keymaster where supported by the device hardware) and the iOS Keychain. Android backups are explicitly disabled (<code>allowBackup=&quot;false&quot;</code>) to prevent token extraction.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.2 Profile & Customization Information</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Hunter Identity:</strong> Your chosen username (unique identifier), display name, bio, gender, country, and timezone.</li>
                <li><strong>Profile Avatar:</strong> You may optionally choose an avatar image from your device&rsquo;s photo gallery (<code>expo-image-picker</code>) to personalize your hunter profile. We request gallery read access only at the moment of selection. Camera access is never requested or used, and feed posts in the current release are text-only.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.3 Private Biometrics & Personalization (Strictly Segregated)</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Body Metrics & Preferences:</strong> Optional body weight, goal weight, preferred training location, and available daily workout time.</li>
                <li><strong>Database Isolation:</strong> Private biometrics are stored in a dedicated, isolated database table (<code>user_biometrics</code>) protected by Row-Level Security (RLS) where only the authenticated owner (<code>auth.uid() = user_id</code>) has access. These metrics are masked to <code>NULL</code> in the public profiles table to eliminate data scraping risk.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.4 Device Sensor & Physical Activity Tracking</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Internal Hardware Step Counter:</strong> With your permission, the App reads internal pedometer hardware sensors via <code>expo-sensors</code> (<code>android.permission.ACTIVITY_RECOGNITION</code> on Android and <code>NSMotionUsageDescription</code> on iOS).</li>
                <li><strong>Activity Metrics:</strong> Daily step count, estimated distance (km), and active duration synced to <code>user_daily_activity</code> with strict owner-only access controls.</li>
                <li><strong>No External Health Suite Access:</strong> We do <strong>NOT</strong> connect to Google Fit, Apple Health, Health Connect, or third-party fitness wearables.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.5 AI Coach Conversations (Google Gemini Flash Lite)</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Interactive Coaching:</strong> General workout guidance, daily mission explanations, and habit encouragement.</li>
                <li><strong>Data Transmitted to AI Provider:</strong> Prompt text and recent conversation history (up to last 10 messages) are transmitted securely via Supabase Edge Function to Google Cloud&rsquo;s Generative Language API powered exclusively by <strong>Google Gemini Flash Lite (<code>gemini-3.5-flash-lite</code>)</strong>.</li>
                <li><strong>Data Not Sent to AI:</strong> We never transmit your email address, account password, user UUID, real name, GPS location, device identifiers, or private body weight metrics to the Gemini AI API.</li>
                <li><strong>Chat Log Retention:</strong> Stored in private database table <code>ai_coach_messages</code> with owner-only access controls (<code>auth.uid() = user_id</code>).</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.6 Social Activity & User-Generated Content</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Social Feed:</strong> Posts, workout logs, comments, and reactions you share on the social feed.</li>
                <li><strong>Friend Connections & Privacy:</strong> Friend requests, mutual friendships, and your list of blocked users (<code>user_blocks</code>). A dedicated &ldquo;Hide your profile from friends&rdquo; toggle allows hiding your profile details from mutual connections.</li>
                <li><strong>Leaderboards:</strong> Public username, avatar, level, rank tier, XP, and streak count.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.7 App Progression, Virtual Economy & Rewards</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>RPG Progression:</strong> Hunter rank (E-Rank through National Rank), level, XP, daily compulsory mission completion, 30-day challenge state, and achievement badges.</li>
                <li><strong>Virtual Currencies & Inventory:</strong> In-game Gold Coins and Diamonds/Gems balances, virtual shop items, and equipment. Currencies have zero real-world cash value and are earned purely through gameplay.</li>
              </ul>

              <h3 className="text-xl text-white mt-6 mb-2">2.8 Push Notifications & Customer Support</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Push Notifications:</strong> Device push notification token linked to your account for reminders and social alerts. Toggleable in Settings.</li>
                <li><strong>Customer Support:</strong> Support ticket category, issue description, and diagnostic timestamps.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">3. Information We DO NOT Collect</h2>
              <p>REAL LEVELING explicitly does <strong>NOT</strong> collect:</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Precise GPS or real-time location.</li>
                <li>Camera access or audio/microphone recordings.</li>
                <li>Financial, banking, credit card, or payment data.</li>
                <li>Third-party health suite data (Google Fit, Apple Health, Health Connect).</li>
                <li>Advertising tracking identifiers (AAID, IDFA).</li>
                <li>Third-party behavioral analytics or crash-tracking SDKs.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">4. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Authenticate identity and maintain secure sessions.</li>
                <li>Operate core gameplay, missions, XP, levels, and ranks.</li>
                <li>Tailor fitness recommendations based on your preferences.</li>
                <li>Track daily steps and active minutes for RPG stat progression.</li>
                <li>Provide interactive AI coaching via Google Gemini Flash Lite.</li>
                <li>Power social feed, friend connections, leaderboards, and user blocking.</li>
                <li>Prevent cheating, botting, and security abuses.</li>
                <li>Troubleshoot and respond to customer support tickets.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">5. How We Share Your Information</h2>
              <p>
                We do not sell, rent, or monetize your personal information to third parties or data brokers. We share data only with trusted infrastructure providers necessary to operate the Services:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Supabase Inc.:</strong> Backend database, Auth, Cloud Storage, Edge Functions (AWS ap-south-1, Mumbai, India).</li>
                <li><strong>Google Cloud / DeepMind:</strong> Generative AI Language Model (Gemini Flash Lite) for AI Coach responses.</li>
                <li><strong>Google LLC:</strong> Google Sign-In (OAuth), only if selected by the user.</li>
                <li><strong>Expo (650 Industries):</strong> Push notification delivery relay.</li>
                <li><strong>Other Users:</strong> Public profile information (username, avatar, rank, level, public feed posts) as intended by social features, subject to Friend Privacy and blocking settings.</li>
                <li><strong>Legal Requirements:</strong> Compliance with applicable laws, court orders, or governmental requests.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">6. Data Security & Storage Architecture</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Encrypted in transit using industry-standard HTTPS / TLS (TLS 1.2 or higher, as negotiated by client and server).</li>
                <li>Passwords hashed using salted cryptographic algorithms (bcrypt); database volumes and cloud media storage buckets encrypted at rest (AES-256).</li>
                <li>Session tokens stored in secure hardware-backed storage via <code>expo-secure-store</code> leveraging Android Keystore / iOS Keychain.</li>
                <li>Android backups explicitly disabled (<code>allowBackup=&quot;false&quot;</code>).</li>
                <li>Database Row-Level Security (RLS) enforced across all private user tables.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">7. Data Retention & Account Deletion</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>In-App Self-Service Deletion:</strong> Accessible anytime via <strong>Profile &rarr; Settings &rarr; Danger Zone &rarr; Delete Account</strong> (type DELETE to confirm). Immediately deletes authentication records, profile, private biometrics, daily activity, AI coach messages, progression, and all uploaded media files in cloud storage.</li>
                <li><strong>Web / Email Deletion:</strong> Available at <a href="https://realleveling.com/delete-account" className="text-indigo-400 hover:underline">https://realleveling.com/delete-account</a> or via email to <strong>reallevling@gmail.com</strong>.</li>
                <li><strong>Retained Records:</strong> Legal acceptance logs (<code>legal_acceptances</code>) are preserved for statutory compliance defense; customer support tickets are retained with user IDs permanently severed and anonymized (<code>sender_id = NULL</code>).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">8. Children&rsquo;s Privacy</h2>
              <p>
                REAL LEVELING is strictly intended for individuals who are at least 13 years of age. We do not knowingly collect personal data from children under 13. If you believe a child under 13 has provided personal data, please contact us at <strong>rrounak495@gmail.com</strong> so we can promptly delete it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">9. Your Legal Rights</h2>
              <p>
                Under applicable data protection laws (including India&rsquo;s Digital Personal Data Protection Act 2023, GDPR, and CCPA), you have the right to access, rectify, delete, restrict processing, and withdraw consent. To exercise your rights, contact <strong>rrounak495@gmail.com</strong> or <strong>reallevling@gmail.com</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">10. Contact Information & Grievance Redressal</h2>
              <p>For privacy inquiries, statutory notices, or grievance redressal:</p>
              <p className="mt-4">
                <strong>Grievance Officer:</strong> Rounak Indal Rathod<br />
                <strong>Legal Inquiries:</strong> rrounak495@gmail.com<br />
                <strong>General Support:</strong> reallevling@gmail.com<br />
                <strong>Official Website:</strong> <a href="https://realleveling.com" className="text-indigo-400 hover:underline">https://realleveling.com</a><br />
                <strong>Operating Location:</strong> CBD Belapur, Navi Mumbai, Maharashtra, India
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
