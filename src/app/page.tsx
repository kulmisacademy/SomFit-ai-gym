import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Features } from "@/components/sections/Features";
import { AIDemo } from "@/components/sections/AIDemo";
import { CameraDemo } from "@/components/sections/CameraDemo";
import { ExerciseLibrary } from "@/components/sections/ExerciseLibrary";
import { WorkoutCategories } from "@/components/sections/WorkoutCategories";
import { Challenges } from "@/components/sections/Challenges";
import { Nutrition } from "@/components/sections/Nutrition";
import { ProgressDashboard } from "@/components/sections/ProgressDashboard";
import { Gamification } from "@/components/sections/Gamification";
import { Calculators } from "@/components/sections/Calculators";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { DownloadApp } from "@/components/sections/DownloadApp";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <AIDemo />
        <CameraDemo />
        <ExerciseLibrary />
        <WorkoutCategories />
        <Challenges />
        <Nutrition />
        <ProgressDashboard />
        <Gamification />
        <Calculators />
        <Testimonials />
        <Pricing />
        <FAQ />
        <DownloadApp />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
