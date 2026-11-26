import { Suspense } from "react";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HomeContent, HomeContentFallback } from "@/components/home/HomeContent";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Suspense fallback={<HomeContentFallback />}>
          <HomeContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
