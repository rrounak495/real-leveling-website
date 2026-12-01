import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the Terms & Conditions for Real Leveling Labs applications including LevoRun and REAL LEVELING.",
  alternates: {
    canonical: "https://realleveling.com/terms",
  },
};

export const revalidate = 3600;

export default async function TermsOfService() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#02040A]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="prose prose-invert mx-auto prose-headings:font-heading prose-headings:font-bold prose-a:text-cyan-400">
          <h1 className="text-4xl md:text-5xl font-black mb-8 text-white tracking-tight">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-12">
            Effective Date: October 26, 2026<br />
            Last Updated: October 26, 2026<br />
            Version: 2.0
          </p>
          
          <div className="space-y-8 text-white/80 leading-relaxed">
            <p>
              Welcome to <strong>REAL LEVELING</strong>. These Terms & Conditions (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you and the operators of REAL LEVELING, <strong>Rounak Indal Rathod</strong> and <strong>Sagar Jha</strong>, based in CBD Belapur, Maharashtra, India. By downloading, registering, or using the Services, you agree to these Terms and our Privacy Policy.
            </p>
            <p>
              If you do not agree to these Terms, you must immediately refrain from accessing or using the App and website.
            </p>

            <section>
              <h2 className="text-2xl text-white mb-4">1. Eligibility</h2>
              <p>
                You must be at least 13 years of age to use REAL LEVELING. If you are under the age of majority in your jurisdiction, you represent and warrant that your parent or legal guardian has reviewed and agreed to these Terms on your behalf.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">2. Account Registration & Security</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>You must provide accurate and complete registration details.</li>
                <li>You are solely responsible for maintaining the confidentiality of your login credentials.</li>
                <li>Accounts are personal and strictly non-transferable. You may not share, sell, or transfer your account to another individual.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">3. Important Fitness & Health Disclaimer</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Not Medical Advice:</strong> REAL LEVELING is for general fitness, motivation, and entertainment purposes only. The Services do not provide medical advice, diagnosis, or clinical healthcare treatment.</li>
                <li><strong>Assumption of Risk:</strong> Physical workouts, calisthenics, and fitness challenges carry inherent physical risks. You voluntarily undertake all exercises and activities at your own risk.</li>
                <li><strong>Doctor Consultation:</strong> Consult a qualified healthcare professional before beginning any new exercise routine, especially if you have pre-existing medical conditions, chronic pain, or injuries.</li>
                <li><strong>Stop if Unwell:</strong> Immediately cease all physical exertion and seek medical attention if you experience chest pain, dizziness, nausea, or shortness of breath.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">4. AI Coach Guidance & Generative AI Limitations</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Automated Machine Learning:</strong> The AI Coach is powered by automated generative language models via <strong>Google Gemini Flash Lite (<code>gemini-3.5-flash-lite</code>)</strong>.</li>
                <li><strong>Informational & Motivational Only:</strong> Guidance provided by the AI Coach is strictly for general motivation, fitness habits, and workout concepts.</li>
                <li><strong>Potential for Errors:</strong> Generative models may occasionally generate inaccurate statements. The AI Coach is not a physician, registered dietitian, or certified personal trainer. Always apply common sense and do not rely on AI output for critical health decisions.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">5. Virtual Economy & Currencies</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>In-Game Virtual Currencies:</strong> In-game Gold Coins and Diamonds/Gems, alongside Hunter XP, levels, and items, are purely virtual gameplay metrics with <strong>ZERO real-world monetary value</strong>.</li>
                <li><strong>Non-Monetary & Non-Refundable:</strong> Virtual currencies cannot be redeemed, exchanged, or refunded for real currency, tangible goods, or services, and cannot be traded outside the App.</li>
                <li><strong>No Real-Money Purchases:</strong> All virtual goods and currencies are earned purely through in-game missions and achievements in the current release.</li>
                <li><strong>Right to Balance:</strong> We reserve the right to modify currency payout formulas, mission rewards, and item pricing to maintain gameplay balance.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">6. Device Sensor Tracking & Fair Play</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>With user permission, the App reads internal pedometer hardware to calculate daily steps and active minutes for RPG progression.</li>
                <li>Cheating, botting, automating physical steps, emulating hardware sensors, or submitting fraudulent telemetry to manipulate leaderboards or challenges is strictly prohibited and constitutes grounds for stat reset or account termination.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">7. User-Generated Content & Code of Conduct</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>You grant us a non-exclusive, worldwide, royalty-free license to display your public profile and social feed posts within the App.</li>
                <li>Harassment, bullying, hate speech, explicit sexual content, violence, and intellectual property infringement are strictly prohibited.</li>
                <li>Users can report and block other accounts. We reserve the right to moderate content, remove posts, and ban offending accounts without prior notice.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">8. Intellectual Property</h2>
              <p>
                All trademarks, logos, Hunter ranking designs, RPG progression systems, artwork, graphics, and software belong exclusively to Rounak Indal Rathod and Sagar Jha. All rights reserved.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">9. Account Suspension & Deletion</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Users may delete their account at any time via <strong>Profile &rarr; Settings &rarr; Danger Zone &rarr; Delete Account</strong> (type DELETE to confirm).</li>
                <li><strong>Permanent Forfeiture:</strong> Account deletion is permanent and irreversible. All Hunter XP, levels, Gold Coins, Diamonds, unlocked titles, and inventory items are permanently destroyed upon deletion.</li>
                <li>We reserve the right to suspend or terminate accounts that violate these Terms or engage in security abuses.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">10. Disclaimer of Warranties & Limitation of Liability</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>The Services are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind.</li>
                <li>To the fullest extent permitted by applicable Indian law, the operators of REAL LEVELING disclaim all liability for indirect, incidental, special, or consequential damages.</li>
                <li>Nothing in these Terms excludes non-waivable statutory consumer protections under the Consumer Protection Act, 2019 of India.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">11. Governing Law & Dispute Resolution</h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of India. Any dispute arising out of or in connection with the Services shall be subject to the exclusive jurisdiction of the competent civil courts located in Navi Mumbai / Thane / Mumbai, Maharashtra, India.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-white mb-4">12. Contact Information</h2>
              <p>For inquiries regarding these Terms & Conditions:</p>
              <p className="mt-4">
                <strong>Founders:</strong> Rounak Indal Rathod &amp; Sagar Jha<br />
                <strong>General Support:</strong> reallevling@gmail.com<br />
                <strong>Legal &amp; Grievance:</strong> rrounak495@gmail.com<br />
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
