"use client";

import Link from "next/link";
import { useEnquiry } from "./EnquiryContext";

export default function Footer() {
  const { openDrawer } = useEnquiry();

  return (
    <footer className="bg-kailasa-dark text-kailasa-bg pt-20 pb-10 border-t border-kailasa-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <h3 className="font-[var(--font-cormorant)] text-2xl tracking-[0.2em] mb-6">
              KAILASA
            </h3>
            <p className="text-kailasa-bg/50 text-sm font-light leading-relaxed mb-6">
              Spaces That Inspire Life. Architecture and interior design for those who appreciate purpose-driven elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-kailasa-gold font-semibold mb-6">
              Explore
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="/about" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/about#team" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  The Team
                </a>
              </li>
              <li>
                <a href="#projects" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-1">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-kailasa-gold font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <button onClick={openDrawer} className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light text-left">
                  Enquire Now
                </button>
              </li>
              <li>
                <a href="mailto:hello@kailasadesign.com" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  hello@kailasadesign.com
                </a>
              </li>
              <li>
                <span className="text-kailasa-bg/70 text-sm font-light">
                  +91 98765 43210
                </span>
              </li>
            </ul>
          </div>

          {/* Social Col */}
          <div className="lg:col-span-1">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-kailasa-gold font-semibold mb-6">
              Social
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-kailasa-bg/70 hover:text-kailasa-gold transition-colors text-sm font-light">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-kailasa-bg/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-kailasa-bg/40 text-xs font-light">
            © {new Date().getFullYear()} Kailasa Design Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-kailasa-bg/40 hover:text-kailasa-bg transition-colors text-xs font-light">
              Privacy Policy
            </a>
            <a href="#" className="text-kailasa-bg/40 hover:text-kailasa-bg transition-colors text-xs font-light">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
