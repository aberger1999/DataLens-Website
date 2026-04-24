import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Screenshots } from "@/components/sections/Screenshots";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { DownloadSection } from "@/components/sections/Download";
import { Donate } from "@/components/sections/Donate";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Screenshots />
      <HowItWorks />
      <DownloadSection />
      <Donate />
      <Footer />
    </main>
  );
}
