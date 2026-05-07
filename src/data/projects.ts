export type ProjectType = "residential" | "commercial";

export interface Project {
  id: string;
  slug: string;
  title: string;
  type: ProjectType;
  client: string;
  location: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  gallery: { src: string; alt: string; size: "small" | "medium" | "large" }[];
}

export const projects: Project[] = [
  {
    id: "p1",
    slug: "the-aurum-villa",
    title: "The Aurum Villa",
    type: "residential",
    client: "Private Client",
    location: "Pune, India",
    year: "2025",
    shortDescription: "A luxurious modern villa blending natural light with contemporary elegance.",
    fullDescription: "The Aurum Villa is a testament to modern luxury living. Designed with a deep respect for natural light and open spaces, this expansive residence features double-height ceilings, seamless indoor-outdoor transitions, and a meticulously curated material palette of travertine, oak, and custom metalwork. The project focused on creating a serene sanctuary that caters to both grand entertaining and intimate family life.",
    coverImage: "/villa-living-room.png",
    gallery: [
      { src: "/villa-living-room.png", alt: "Double-height living room with contemporary chandelier", size: "large" },
      { src: "/villa-kitchen.png", alt: "Luxurious modern kitchen with marble island", size: "medium" },
    ],
  },
  {
    id: "p2",
    slug: "serenity-penthouse",
    title: "Serenity Penthouse",
    type: "residential",
    client: "Private Client",
    location: "Mumbai, India",
    year: "2024",
    shortDescription: "A warm, sophisticated urban retreat high above the city.",
    fullDescription: "Perched high above the bustling streets, the Serenity Penthouse offers a warm, sophisticated retreat. We employed a muted palette of earth tones, warm wood paneling, and soft gold accents to create an atmosphere of quiet luxury. The spatial planning maximizes the panoramic city views while ensuring deep comfort in the private quarters.",
    coverImage: "/hero-interior.png",
    gallery: [
      { src: "/hero-interior.png", alt: "Warm modern living area with golden hour sunlight", size: "large" },
    ],
  },
  {
    id: "p3",
    slug: "the-sikchi-resort",
    title: "The Sikchi Resort",
    type: "commercial",
    client: "Sikchi Group",
    location: "Lonavala, India",
    year: "2024",
    shortDescription: "A harmonious blend of natural tranquility and modern luxury hospitality.",
    fullDescription: "The Sikchi Resort redefines luxury hospitality by seamlessly integrating organic textures with sophisticated architectural lines. Designed to be an immersive sanctuary, the resort features a grand sunlit lobby, bespoke luxury suites, and expansive outdoor lounging areas that blend beautifully into the surrounding tropical landscape.",
    coverImage: "/resort-lobby.png",
    gallery: [
      { src: "/resort-lobby.png", alt: "Grand sunlit resort lobby with high ceilings", size: "large" },
      { src: "/resort-suite.png", alt: "Luxury hotel suite with bespoke wooden furniture", size: "medium" },
      { src: "/resort-outdoor.png", alt: "Outdoor luxury resort lounge area", size: "large" },
    ],
  },
  {
    id: "p4",
    slug: "vertex-corporate",
    title: "Vertex Corporate HQ",
    type: "commercial",
    client: "Vertex Tech",
    location: "Bengaluru, India",
    year: "2025",
    shortDescription: "A sophisticated modern workplace fostering collaboration and well-being.",
    fullDescription: "Vertex Corporate HQ was designed to reflect the innovative spirit of a modern tech company while prioritizing employee well-being. The reception area makes a bold statement with a living green wall and sleek marble desk. Throughout the workspace, polished concrete floors and contemporary lounge seating create an environment that is both professional and deeply inspiring.",
    coverImage: "/office-reception.png",
    gallery: [
      { src: "/office-reception.png", alt: "Sophisticated modern corporate office reception", size: "large" },
    ],
  },
];
