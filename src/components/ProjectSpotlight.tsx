"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const IMAGES = [
  {
    src: "/resort-lobby.png",
    alt: "The Sikchi Resort – Grand sunlit lobby with natural stone and high ceilings",
    size: "large",
  },
  {
    src: "/resort-suite.png",
    alt: "The Sikchi Resort – Luxury suite with bespoke wooden furniture",
    size: "medium",
  },
  {
    src: "/resort-outdoor.png",
    alt: "The Sikchi Resort – Outdoor lounge blending into the landscape",
    size: "medium",
  },
];

export default function ProjectSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    /* Title mask-in animation on scroll */
    const titleObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.3 }
    );

    if (titleRef.current) titleObs.observe(titleRef.current);

    /* Reveal animation for general elements */
    const revealObs = new IntersectionObserver(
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
    reveals?.forEach((el) => revealObs.observe(el));

    /* Parallax effect on images */
    const handleScroll = () => {
      imageRefs.current.forEach((imgEl) => {
        if (!imgEl) return;
        const rect = imgEl.getBoundingClientRect();
        const windowH = window.innerHeight;
        if (rect.top < windowH && rect.bottom > 0) {
          const progress = (windowH - rect.top) / (windowH + rect.height);
          const offset = (progress - 0.5) * 40; // subtle parallax
          const img = imgEl.querySelector(".parallax-image") as HTMLElement;
          if (img) img.style.transform = `translateY(${offset}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      titleObs.disconnect();
      revealObs.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 bg-kailasa-bg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Label */}
        <div className="mb-4 reveal">
          <span className="text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold">
            Featured Project
          </span>
        </div>

        {/* Title with mask-in */}
        <h2
          ref={titleRef}
          className="animate-mask-in font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-light text-kailasa-text mb-6 tracking-tight"
        >
          Project Spotlight
        </h2>

        <div className="section-divider !mx-0 mb-16 reveal" />

        {/* Split Layout: Sticky Description + Scrolling Gallery */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: Sticky Description */}
          <div className="lg:w-2/5">
            <div className="lg:sticky lg:top-32 space-y-6 reveal">
              <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold border border-kailasa-gold/30 px-3 py-1.5">
                Commercial Project
              </span>

              <h3 className="font-[var(--font-cormorant)] text-3xl md:text-4xl font-light text-kailasa-text tracking-tight">
                The Sikchi Resort
              </h3>

              <p className="text-kailasa-text-light text-sm md:text-base leading-relaxed font-light">
                A harmonious blend of natural tranquility and modern luxury. The
                Sikchi Resort project redefines hospitality, seamlessly
                integrating organic textures with sophisticated architectural
                lines to create an immersive sanctuary for guests.
              </p>

              <div className="pt-4">
                <a href="#" className="btn-ghost text-[10px]">
                  View Full Project
                </a>
              </div>
            </div>
          </div>

          {/* Right: Masonry Gallery with Parallax */}
          <div className="lg:w-3/5 space-y-6 md:space-y-8">
            {IMAGES.map((img, i) => (
              <div
                key={img.src}
                ref={(el) => { imageRefs.current[i] = el; }}
                className="overflow-hidden reveal"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="parallax-image">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={img.size === "large" ? 750 : 600}
                    className={`w-full object-cover rounded-sm ${
                      img.size === "large"
                        ? "h-[350px] md:h-[450px]"
                        : "h-[280px] md:h-[350px]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
