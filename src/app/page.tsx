"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import SelectedWorks from "@/components/SelectedWorks";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-kailasa-bg text-kailasa-text">
      <Navbar />
      <Hero />
      <Stats />
      <SelectedWorks />
      <Team />
      <Footer />
    </main>
  );
}
