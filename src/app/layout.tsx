import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://realleveling.com"),
  title: {
    default: "Real Leveling Labs | Building Technology That Moves You Forward",
    template: "%s | Real Leveling Labs",
  },
  description:
    "Real Leveling Labs builds innovative digital products for everyday fitness, productivity, and personal progress — featuring LevoRun on Google Play.",
  keywords: [
    "Real Leveling Labs",
    "REAL LEVELING",
    "LevoRun",
    "step tracker",
    "running app",
    "task reminder app",
    "fitness progression",
    "gamified self-improvement",
    "Android fitness app",
  ],
  openGraph: {
    title: "Real Leveling Labs | Building Technology That Moves You Forward",
    description:
      "Real Leveling Labs builds innovative digital products for everyday fitness, productivity, and personal progress — featuring LevoRun on Google Play.",
    url: "https://realleveling.com",
    siteName: "Real Leveling Labs",
    images: [
      {
        url: "https://realleveling.com/logo.png",
        width: 1024,
        height: 1024,
        alt: "Real Leveling Labs Official Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Leveling Labs | Building Technology That Moves You Forward",
    description:
      "Real Leveling Labs builds innovative digital products for everyday fitness, productivity, and personal progress — featuring LevoRun on Google Play.",
    images: ["https://realleveling.com/logo.png"],
  },
  alternates: {
    canonical: "https://realleveling.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#02040A] text-white flex flex-col font-sans selection:bg-cyan-500/30 selection:text-white">
        <SmoothScrollProvider>
          <Header />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
