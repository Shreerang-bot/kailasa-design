import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

// Placeholder data for the full team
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
  {
    name: "Coming Soon",
    role: "Senior Designer",
    image: "/gaurav-portrait.png", // Placeholder image
    summary: "Details about our talented team members will be shared here soon.",
  },
  {
    name: "Coming Soon",
    role: "Project Manager",
    image: "/trupti-portrait.png", // Placeholder image
    summary: "Details about our talented team members will be shared here soon.",
  }
];

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden bg-kailasa-bg text-kailasa-text">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-kailasa-bg overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center relative z-10 reveal is-visible">
          <h1 className="font-[var(--font-cormorant)] text-5xl md:text-7xl lg:text-8xl font-light text-kailasa-text tracking-tight mb-8">
            Our Story
          </h1>
          <div className="section-divider mb-8" />
          <p className="text-kailasa-text-light text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            [Placeholder Info] We believe that every space has a story to tell. 
            At Kailasa Design Studio, our journey began with a simple yet profound vision: 
            to craft environments that resonate with the soul. Over the years, we have 
            transformed countless spaces into timeless experiences, merging functionality 
            with unparalleled elegance. (More details to be added here...)
          </p>
        </div>
      </section>

      {/* The Full Team Section */}
      <section id="team" className="py-24 md:py-32 bg-kailasa-bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16 md:mb-24 reveal is-visible">
            <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-kailasa-gold font-semibold mb-4">
              Our People
            </span>
            <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-light text-kailasa-text tracking-tight mb-6">
              Meet The Team
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {TEAM.map((member, i) => (
              <div
                key={i}
                className="team-card group relative overflow-hidden rounded-sm reveal is-visible"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Image */}
                <div className="aspect-[3/4] relative overflow-hidden bg-[#e0dcd5]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="team-card-image object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>

                {/* Hover overlay & info */}
                <div className="absolute inset-0 bg-gradient-to-t from-kailasa-dark/90 via-kailasa-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6 team-card-info flex flex-col justify-end h-full">
                    <h3 className="font-[var(--font-cormorant)] text-2xl font-medium text-kailasa-bg mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-kailasa-gold mb-3 font-semibold">
                      {member.role}
                    </p>
                    <p className="text-kailasa-bg/80 text-xs leading-relaxed font-light line-clamp-4">
                      {member.summary}
                    </p>
                  </div>
                </div>

                {/* Default state info */}
                <div className="absolute bottom-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                  <div className="bg-kailasa-bg/90 backdrop-blur-sm px-4 py-2">
                    <h3 className="font-[var(--font-cormorant)] text-lg font-medium text-kailasa-text mb-0.5">
                      {member.name}
                    </h3>
                    <p className="text-[8px] tracking-[0.2em] uppercase text-kailasa-gold-dark font-semibold">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
