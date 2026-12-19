import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AlgoLab: Laboratorium Interaktif Simulasi Algoritma Informatika",
    template: "%s | AlgoLab",
  },
  description:
    "Platform pembelajaran visual interaktif algoritma informatika lima domain: Pathfinding, Data Mining, Machine Learning, NLP, dan Forecasting dengan kalkulasi matematis riil dan analisis alur.",
  keywords: [
    "algoritma",
    "simulasi algoritma",
    "pathfinding",
    "A* algorithm",
    "k-means clustering",
    "k-nearest neighbors",
    "moving average",
    "tf-idf",
    "informatika",
    "visualisasi algoritma",
  ],
  authors: [{ name: "AlgoLab Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexMono.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-[#FFFFFF]">{children}</body>
    </html>
  );
}
