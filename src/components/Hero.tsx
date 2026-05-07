"use client";

import Image from "next/image";
import { useEnquiry } from "./EnquiryContext";

export default function Hero() {
  const { openDrawer } = useEnquiry();

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-kailasa-bg overflow-hidden flex items-center"
    >
      {/* Background decorative grain */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 md:pt-32 md:pb-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 w-full">
        {/* Left Text Content */}
        <div className="flex-1 text-center lg:text-left space-y-8 max-w-xl">
          {/* Headline */}
          <h1
            className="font-[var(--font-cormorant)] text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-light text-kailasa-text leading-[1.05] animate-fade-in-up tracking-tight"
          >
            Spaces That
            <br />
            <span className="font-light italic text-kailasa-gold">Inspire</span>{" "}
            Life
          </h1>

          {/* Divider */}
          <div className="section-divider !mx-0 lg:!ml-0 animate-fade-in delay-200" />

          {/* Subtitle */}
          <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-kailasa-text-light font-medium animate-fade-in-up delay-300">
            Architecture. Interiors. Purpose.
          </p>

          {/* CTA */}
          <div className="animate-fade-in-up delay-500">
            <a
              href="#projects"
              className="btn-ghost inline-flex"
              id="hero-explore-btn"
            >
              Explore Our Work
            </a>
          </div>
        </div>

        {/* Right Image with Ken Burns */}
        <div className="flex-1 w-full max-w-2xl">
          <div className="relative overflow-hidden rounded-sm shadow-2xl">
            <div className="animate-ken-burns">
              <Image
                src="/hero-interior.png"
                alt="Luxurious modern interior living room designed by Kailasa Design Studio"
                width={1200}
                height={800}
                className="w-full h-[400px] md:h-[520px] lg:h-[580px] object-cover"
                priority
              />
            </div>

            {/* Floating Badge – "20+ Years" */}
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 animate-slide-up-badge">
              <div className="bg-kailasa-dark/80 backdrop-blur-md px-5 py-3 md:px-6 md:py-4 border border-kailasa-bg/10">
                <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-kailasa-gold-light font-medium">
                  Crafting Elegance
                </p>
                <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-kailasa-bg/60 mt-0.5">
                  20+ Years of Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-kailasa-bg to-transparent pointer-events-none" />
    </section>
  );
}
