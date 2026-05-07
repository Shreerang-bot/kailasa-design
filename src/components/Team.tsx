"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const TEAM = [
  {
    name: "Gaurav Biyani",
    role: "Principal Designer & Founder",
    image: "/gaurav-portrait.png",
    summary:
      "With over two decades of visionary design experience, Gaurav leads Kailasa with a passion for spatial harmony, creating environments that balance aesthetic brilliance with absolute functional purpose.",
  },
  {
    name: "Trupti Biyani",
    role: "Lead Architect & Co-Founder",
    image: "/trupti-portrait.png",
    summary:
      "Trupti specializes in structural elegance and sustainable materials. Her innovative approach to modern luxury ensures every project is not just built, but meticulously crafted to elevate the everyday experience.",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-24 md:py-32 bg-kailasa-bg-dark"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16 md:mb-24 reveal">
          <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold mb-4">
            About Us
          </span>
          <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-light text-kailasa-text tracking-tight mb-6">
            The Founders
          </h2>
          <div className="section-divider mb-8" />
          <a href="/about" className="btn-ghost">Meet The Full Team</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mt-8">
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              className="team-card group relative overflow-hidden rounded-sm reveal"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Image */}
              <div className="aspect-[3/4] md:aspect-[4/5] relative overflow-hidden bg-[#e0dcd5]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="team-card-image object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Hover overlay & info */}
              <div className="absolute inset-0 bg-gradient-to-t from-kailasa-dark/90 via-kailasa-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 team-card-info flex flex-col justify-end h-full">
                  <h3 className="font-[var(--font-cormorant)] text-3xl font-medium text-kailasa-bg mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-kailasa-gold mb-4 font-semibold">
                    {member.role}
                  </p>
                  <p className="text-kailasa-bg/80 text-sm leading-relaxed font-light line-clamp-4">
                    {member.summary}
                  </p>
                </div>
              </div>

              {/* Default state info (visible before hover on mobile, or bottom tag on desktop) */}
              <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity duration-300">
                <div className="bg-kailasa-bg/90 backdrop-blur-sm px-5 py-3">
                  <h3 className="font-[var(--font-cormorant)] text-xl font-medium text-kailasa-text mb-0.5">
                    {member.name}
                  </h3>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-kailasa-gold-dark font-semibold">
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
