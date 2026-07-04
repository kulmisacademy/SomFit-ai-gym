import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SomFit – AI Fitness Coach & Smart Workout Platform",
  description:
    "Africa's first AI-powered fitness platform. Personalized workouts, smart nutrition, camera-powered exercise tracking, and AI coaching—all in one app.",
  keywords: [
    "AI fitness",
    "workout app",
    "Somali fitness",
    "camera AI",
    "meal planner",
    "SomFit",
    "Africa fitness",
  ],
  openGraph: {
    title: "SomFit – Train Smarter. Live Stronger.",
    description:
      "Personalized workouts, smart nutrition, and AI coaching powered by cutting-edge technology.",
    type: "website",
    locale: "en_US",
    siteName: "SomFit",
  },
  twitter: {
    card: "summary_large_image",
    title: "SomFit – AI Fitness Coach",
    description: "Train Smarter. Live Stronger. Powered by AI.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-background text-foreground"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
