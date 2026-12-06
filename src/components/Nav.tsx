"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#reel", label: "Reel" },
  { href: "/#work", label: "Work" },
  { href: "/#personal", label: "Personal" },
  // { href: "/#credits", label: "Credits" }, // filmography hidden
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  // transparent at the very top; frosted glass once the page scrolls under it
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "px-3 pt-3 md:px-6" : "px-0 pt-0"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-[1600px] items-center justify-between border px-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-10 ${
          scrolled
            ? "h-14 rounded-2xl border-white/10 bg-[#0b0e10]/55 shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl backdrop-saturate-150"
            : "h-16 rounded-none border-transparent bg-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={(e) => {
            // Intentionally a full refresh (not client navigation), landing at the top:
            // scroll to 0 first so the browser restores 0, and drop any #section.
            e.preventDefault();
            window.scrollTo(0, 0);
            window.location.assign(new URL("/", window.location.origin).href);
          }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-white"
        >
          {profile.name}
        </Link>
        <div className="flex items-center gap-5 md:gap-8">
          <ul className="hidden gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-mono text-xs uppercase tracking-[0.2em] text-white/70 transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
