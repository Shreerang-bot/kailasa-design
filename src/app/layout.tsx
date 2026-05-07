import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryContext";
import EnquiryDrawer from "@/components/EnquiryDrawer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kailasa Design Studio — Architecture. Interiors. Purpose.",
  description:
    "Kailasa Design Studio crafts extraordinary spaces that inspire life. With 20+ years of experience in residential and commercial architecture, we blend aesthetic brilliance with functional purpose.",
  keywords: [
    "architecture",
    "interior design",
    "Kailasa Design Studio",
    "luxury interiors",
    "residential design",
    "commercial architecture",
  ],
  openGraph: {
    title: "Kailasa Design Studio — Spaces That Inspire Life",
    description:
      "Crafting extraordinary residential and commercial spaces with 20+ years of design excellence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
        <EnquiryProvider>
          {children}
          <EnquiryDrawer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
