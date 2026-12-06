import Link from "next/link";
import { profile } from "@/data/site";
import { ReelButton, ReelModal } from "./Reel";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#credits", label: "Credits" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <>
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
            <ReelButton className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-white transition hover:border-white">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Reel
            </ReelButton>
          </div>
        </nav>
      </header>
      <ReelModal />
    </>
  );
}
