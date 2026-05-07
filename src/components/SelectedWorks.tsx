"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Get 2 residential and 2 commercial projects for the homepage
  const displayProjects = [
    ...projects.filter(p => p.type === "residential").slice(0, 2),
    ...projects.filter(p => p.type === "commercial").slice(0, 2)
  ];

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
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 bg-kailasa-bg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 reveal">
          <div>
            <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold mb-4">
              Portfolio
            </span>
            <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-light text-kailasa-text tracking-tight">
              Projects
            </h2>
          </div>
          <div className="mt-8 md:mt-0 flex gap-6">
            <Link href="/projects/residential" className="text-xs tracking-[0.15em] uppercase font-medium text-kailasa-text hover:text-kailasa-gold transition-colors pb-1 border-b border-transparent hover:border-kailasa-gold">
              All Residential
            </Link>
            <Link href="/projects/commercial" className="text-xs tracking-[0.15em] uppercase font-medium text-kailasa-text hover:text-kailasa-gold transition-colors pb-1 border-b border-transparent hover:border-kailasa-gold">
              All Commercial
            </Link>
          </div>
        </div>

        <div className="section-divider !mx-0 mb-16 reveal" />

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {displayProjects.map((project, i) => (
            <Link 
              href={`/project/${project.slug}`}
              key={project.id}
              className="group block reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="overflow-hidden relative rounded-sm aspect-[4/3] md:aspect-square lg:aspect-[4/3] mb-6 bg-kailasa-bg-dark">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-kailasa-dark/0 group-hover:bg-kailasa-dark/20 transition-colors duration-500 flex items-center justify-center">
                  <span className="bg-kailasa-bg/90 backdrop-blur-md px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold text-kailasa-text opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    View Project
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-[var(--font-cormorant)] text-2xl lg:text-3xl font-medium text-kailasa-text mb-2 group-hover:text-kailasa-gold transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-kailasa-text-light font-light max-w-sm">
                    {project.shortDescription}
                  </p>
                </div>
                <span className="text-[9px] tracking-[0.25em] uppercase text-kailasa-gold font-semibold border border-kailasa-gold/30 px-2 py-1 mt-1">
                  {project.type}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
