"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export default function ProjectPage(props: { params: Promise<{ slug: string }> }) {
  const params = use(props.params);
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax effect for hero image
    const handleScroll = () => {
      if (!headerRef.current) return;
      const scrolled = window.scrollY;
      const img = headerRef.current.querySelector(".hero-parallax") as HTMLElement;
      if (img) {
        img.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Reveal animations for content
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

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-kailasa-bg text-kailasa-text flex flex-col">
      <Navbar />

      {/* Hero Parallax Header */}
      <header ref={headerRef} className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden bg-kailasa-dark">
        <div className="absolute inset-0 hero-parallax will-change-transform">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover opacity-60"
            priority
          />
        </div>
        
        {/* Title Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24 px-6 lg:px-10 max-w-7xl mx-auto w-full z-10">
          <div className="animate-fade-in-up">
            <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold mb-4 border border-kailasa-gold/30 px-3 py-1.5 backdrop-blur-sm">
              {project.type}
            </span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-7xl lg:text-8xl font-light text-kailasa-bg tracking-tight mb-4 drop-shadow-lg">
              {project.title}
            </h1>
            <p className="text-kailasa-bg/80 text-sm md:text-lg font-light tracking-[0.1em] max-w-2xl drop-shadow-md">
              {project.location}
            </p>
          </div>
        </div>
      </header>

      {/* Project Details */}
      <section className="py-20 md:py-32 px-6 lg:px-10 max-w-7xl mx-auto w-full flex-1">
        
        {/* Back Link & Info Grid */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24 reveal">
          <div className="lg:w-1/3">
            <Link 
              href={`/projects/${project.type}`} 
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-kailasa-gold hover:text-kailasa-gold-dark transition-colors mb-12"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              All {project.type}
            </Link>

            <div className="space-y-8 border-l border-kailasa-gold/20 pl-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-kailasa-text-light font-semibold mb-1">Client</p>
                <p className="text-sm font-medium">{project.client}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-kailasa-text-light font-semibold mb-1">Location</p>
                <p className="text-sm font-medium">{project.location}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-kailasa-text-light font-semibold mb-1">Year</p>
                <p className="text-sm font-medium">{project.year}</p>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <h2 className="font-[var(--font-cormorant)] text-3xl md:text-4xl text-kailasa-text mb-8 leading-relaxed">
              {project.shortDescription}
            </h2>
            <p className="text-kailasa-text-light leading-loose font-light">
              {project.fullDescription}
            </p>
          </div>
        </div>

        {/* Animated Gallery */}
        <div className="space-y-16 md:space-y-32">
          {project.gallery.map((img, i) => (
            <div key={i} className="reveal">
              <div className="relative overflow-hidden rounded-sm bg-kailasa-bg-dark w-full aspect-video md:aspect-[21/9]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
              <p className="text-center mt-4 text-[10px] tracking-[0.2em] uppercase text-kailasa-text-light font-light">
                {img.alt}
              </p>
            </div>
          ))}
        </div>

        {/* Next Project Hint */}
        <div className="mt-32 pt-16 border-t border-kailasa-gold/20 text-center reveal">
          <p className="text-[10px] tracking-[0.3em] uppercase text-kailasa-text-light font-semibold mb-4">
            Continue Exploring
          </p>
          <Link 
            href={`/projects/${project.type}`}
            className="font-[var(--font-cormorant)] text-4xl hover:text-kailasa-gold transition-colors"
          >
            More {project.type} Works
          </Link>
        </div>

      </section>

      <Footer />
    </main>
  );
}
