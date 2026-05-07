import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects, ProjectType } from "@/data/projects";

export async function generateStaticParams() {
  return [{ type: "residential" }, { type: "commercial" }];
}

export default async function CategoryPage(props: { params: Promise<{ type: string }> }) {
  const params = await props.params;
  const type = params.type as ProjectType;
  
  if (type !== "residential" && type !== "commercial") {
    notFound();
  }

  const categoryProjects = projects.filter((p) => p.type === type);

  return (
    <main className="min-h-screen bg-kailasa-bg text-kailasa-text flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 md:pt-48 pb-24 md:pb-32 px-6 lg:px-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-16 md:mb-24 animate-fade-in-up">
          <Link href="/" className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-kailasa-gold hover:text-kailasa-gold-dark transition-colors mb-8">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back Home
          </Link>
          <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl lg:text-7xl font-light tracking-tight capitalize mb-6">
            {type} Projects
          </h1>
          <div className="section-divider !mx-0" />
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 gap-8 md:gap-12 space-y-8 md:space-y-12">
          {categoryProjects.map((project, i) => (
            <Link
              href={`/project/${project.slug}`}
              key={project.id}
              className="group block break-inside-avoid animate-fade-in-up"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="overflow-hidden relative rounded-sm mb-6 bg-kailasa-bg-dark">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  width={800}
                  height={1000}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-kailasa-dark/0 group-hover:bg-kailasa-dark/20 transition-colors duration-500 flex items-center justify-center">
                  <span className="bg-kailasa-bg/90 backdrop-blur-md px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold text-kailasa-text opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    View Project
                  </span>
                </div>
              </div>
              
              <h3 className="font-[var(--font-cormorant)] text-2xl lg:text-3xl font-medium text-kailasa-text mb-2 group-hover:text-kailasa-gold transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-kailasa-text-light font-light">
                {project.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
