import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://vicky-mahajan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Vicky Mahajan — Full Stack Developer",
  description:
    "Full Stack Developer with hands-on experience building MERN stack apps and Python projects. Specialized in React, Node.js, Python & MongoDB. Building fast, scalable, production-ready web applications. Based in Ghaziabad, India.",
  keywords: [
    "Vicky Mahajan",
    "Full Stack Developer",
    "React Developer",
    "MERN Stack",
    "Python Developer",
    "Node.js",
    "Portfolio",
    "Ghaziabad",
    "India",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Vicky Mahajan", url: BASE_URL }],
  creator: "Vicky Mahajan",
  openGraph: {
    title: "Vicky Mahajan — Full Stack Developer",
    description:
      "Full Stack Developer building modern web applications with React, Node.js & Python. 9+ projects, MERN stack & AI/ML.",
    url: BASE_URL,
    siteName: "Vicky Mahajan Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vicky Mahajan — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vicky Mahajan — Full Stack Developer",
    description:
      "Full Stack Developer building modern web applications with React, Node.js & Python.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased">
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
