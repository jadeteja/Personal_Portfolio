import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://jadeteja.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jade Teja | Software Developer & Java Full Stack Developer",
  description:
    "Jade Teja is a Software Developer based in Hyderabad, India, specializing in Java, Spring Boot, React.js, REST APIs, SQL and enterprise application development.",
  keywords: [
    "Jade Teja",
    "Software Developer",
    "Java Full Stack Developer",
    "Spring Boot",
    "React.js",
    "Hyderabad",
    "Portfolio",
  ],
  authors: [{ name: "Jade Teja" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jade Teja | Software Developer & Java Full Stack Developer",
    description:
      "Exploring The Teja Universe — Enterprise applications, Java, Spring Boot, React.js, and full-stack engineering.",
    url: siteUrl,
    siteName: "JADE TEJA — BEYOND THE ORDINARY",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jade Teja | Software Developer & Java Full Stack Developer",
    description:
      "Engineering Beyond Limits. Java Full Stack Developer based in Hyderabad, India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${orbitron.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#030305] text-[#E8EDF5] antialiased film-grain">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#101018] focus:text-[#82D9FF] focus:border focus:border-[#82D9FF] focus:rounded"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
