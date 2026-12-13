import type { Metadata } from "next";
import { Arizonia, Geist, Geist_Mono, Instrument_Serif, Lexend } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CursorLight } from "@/components/CursorLight";
import { Nav } from "@/components/Nav";
import { FloatingActions } from "@/components/FloatingActions";
import { profile } from "@/data/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"] });
const arizonia = Arizonia({ variable: "--font-arizonia", subsets: ["latin"], weight: "400" });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} ${lexend.variable} ${arizonia.variable} antialiased`}
    >
      <body className="min-h-screen">
        <SmoothScroll />
        <CursorLight />
        <div className="grain" aria-hidden />
        <Nav />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
