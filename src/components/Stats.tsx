"use client";

import { useEffect, useRef } from "react";

export default function Stats() {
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
      { threshold: 0.15 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-kailasa-bg relative z-10">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 reveal">
        <div className="border border-kailasa-gold/20 p-8 md:p-12 flex flex-col md:flex-row justify-around items-center gap-10 bg-kailasa-bg-dark/30">
          
          <div className="text-center flex-1">
            <h3 className="font-[var(--font-cormorant)] text-5xl md:text-6xl font-light text-kailasa-text mb-3">100+</h3>
            <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-kailasa-text-light font-medium">Project Implemented</p>
          </div>

          <div className="hidden md:block w-px h-16 bg-kailasa-gold/20"></div>

          <div className="text-center flex-1">
            <h3 className="font-[var(--font-cormorant)] text-5xl md:text-6xl font-light text-kailasa-text mb-3">20+</h3>
            <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-kailasa-text-light font-medium">Years Experience</p>
          </div>

          <div className="hidden md:block w-px h-16 bg-kailasa-gold/20"></div>

          <div className="text-center flex-1">
            <h3 className="font-[var(--font-cormorant)] text-5xl md:text-6xl font-light text-kailasa-text mb-3">70+</h3>
            <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-kailasa-text-light font-medium">Satisfied Clients</p>
          </div>

        </div>
      </div>
    </section>
  );
}
