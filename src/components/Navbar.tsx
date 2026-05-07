"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useEnquiry } from "./EnquiryContext";

/* ===== Kailasa Logo SVG ===== */
function KailasaLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* K Icon – geometric abstraction */}
      <g stroke="currentColor" strokeWidth="1.2" fill="none">
        <path d="M8 4L20 20L8 36" />
        <path d="M4 8L16 20L4 32" />
        <path d="M14 4L26 20L14 36" />
        <line x1="20" y1="4" x2="20" y2="36" />
      </g>
      {/* Divider */}
      <line x1="38" y1="8" x2="38" y2="32" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
      {/* KAILASA text */}
      <text
        x="48"
        y="22"
        fontFamily="var(--font-cormorant), serif"
        fontSize="16"
        fontWeight="400"
        letterSpacing="5"
        fill="currentColor"
      >
        KAILASA
      </text>
      {/* DESIGN STUDIO subtitle */}
      <text
        x="48"
        y="34"
        fontFamily="var(--font-inter), sans-serif"
        fontSize="6.5"
        fontWeight="400"
        letterSpacing="4"
        fill="currentColor"
        opacity="0.65"
      >
        DESIGN STUDIO
      </text>
    </svg>
  );
}



const PROJECT_ITEMS = [
  { label: "Residential", href: "/projects/residential" },
  { label: "Commercial", href: "/projects/commercial" },
];

/* ===== Magnetic Button Hook ===== */
function useMagneticButton() {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
    ref.current.style.transition = "transform 0.4s ease";
    setTimeout(() => {
      if (ref.current) ref.current.style.transition = "";
    }, 400);
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const aboutTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const projectsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { openDrawer } = useEnquiry();
  const magnetic = useMagneticButton();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close dropdowns on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node))
        setAboutOpen(false);
      if (projectsRef.current && !projectsRef.current.contains(e.target as Node))
        setProjectsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-kailasa-bg/95 backdrop-blur-md py-3 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group" id="nav-logo">
          <KailasaLogo
            className={`h-9 w-auto transition-colors duration-500 ${
              scrolled ? "text-kailasa-text" : "text-kailasa-text"
            }`}
          />
        </Link>

        {/* Desktop Center Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {/* About */}
          <a
            href="/about"
            className="text-xs font-medium tracking-[0.2em] uppercase text-kailasa-text/70 hover:text-kailasa-gold transition-colors duration-300"
            id="nav-about"
          >
            About
          </a>

          {/* Services */}
          <a
            href="#services"
            className="text-xs font-medium tracking-[0.2em] uppercase text-kailasa-text/70 hover:text-kailasa-gold transition-colors duration-300"
            id="nav-services"
          >
            Services
          </a>

          {/* Projects Dropdown */}
          <div
            ref={projectsRef}
            className="relative"
            onMouseEnter={() => {
              if (projectsTimeout.current) clearTimeout(projectsTimeout.current);
              setProjectsOpen(true);
            }}
            onMouseLeave={() => {
              projectsTimeout.current = setTimeout(() => setProjectsOpen(false), 200);
            }}
          >
            <button
              onClick={() => setProjectsOpen(!projectsOpen)}
              className="flex items-center gap-1 text-xs font-medium tracking-[0.2em] uppercase text-kailasa-text/70 hover:text-kailasa-gold transition-colors duration-300"
              id="nav-projects"
            >
              Projects
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className={`nav-dropdown ${projectsOpen ? "nav-dropdown--open" : ""}`}>
              {PROJECT_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setProjectsOpen(false)}
                  className="block px-5 py-2.5 text-xs tracking-widest uppercase text-kailasa-text/70 hover:text-kailasa-gold hover:bg-kailasa-gold/5 transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <button
            onClick={openDrawer}
            className="text-xs font-medium tracking-[0.2em] uppercase text-kailasa-text/70 hover:text-kailasa-gold transition-colors duration-300"
            id="nav-contact"
          >
            Contact
          </button>
        </div>

        {/* Desktop CTA – Magnetic ghost button */}
        <div
          className="hidden lg:block"
          onMouseMove={magnetic.handleMouseMove}
          onMouseLeave={magnetic.handleMouseLeave}
        >
          <button
            ref={magnetic.ref}
            onClick={openDrawer}
            className="btn-ghost"
            id="nav-enquire-cta"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-kailasa-text p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          id="nav-mobile-toggle"
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M3.75 9h16.5M3.75 15h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Full-Screen Menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-0 bg-kailasa-bg z-40 flex flex-col justify-center items-center gap-8 animate-fade-in">
          {/* Close button */}
          <button
            className="absolute top-6 right-6 p-2 text-kailasa-text"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {[
            { label: "About", href: "/about" },
            { label: "Services", href: "#services" },
            { label: "Projects", href: "#projects" },
          ].map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-menu-item text-3xl font-[var(--font-cormorant)] tracking-[0.1em] text-kailasa-text hover:text-kailasa-gold transition-colors"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              openDrawer();
            }}
            className="mobile-menu-item btn-ghost mt-4"
            style={{ animationDelay: "300ms" }}
          >
            Enquire Now
          </button>
        </div>
      )}
    </nav>
  );
}
