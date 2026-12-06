import Link from "next/link";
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
  return (
    <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="font-mono text-xs uppercase tracking-[0.3em] text-white">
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
