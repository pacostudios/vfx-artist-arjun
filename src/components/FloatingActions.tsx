"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/site";

const actions = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: "Download resume",
    href: profile.cv,
    download: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 4v11" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 20h14" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.65-4.55-3.86-4.55-1.78 0-2.58.98-3.02 1.67V8.5h-3.38V20h3.38v-6.2c0-1.64.31-3.22 2.34-3.22 2 0 2.03 1.87 2.03 3.33V20h3.38l-.87-6.6Z" />
      </svg>
    ),
  },
];

const STORAGE_KEY = "floating-actions-minimized";

const CHANGE_EVENT = "floating-actions-change";

// Small screens (narrow phones, or phones held sideways) start minimized so the panel doesn't cover the page; once the visitor
// toggles it, their choice is remembered in localStorage. The server render starts expanded.
const SMALL_SCREEN = "(max-width: 767px), (max-height: 500px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(SMALL_SCREEN);
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  mq.addEventListener("change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    mq.removeEventListener("change", onChange);
  };
}
const getMinimized = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === null ? window.matchMedia(SMALL_SCREEN).matches : stored === "1";
};
const getServerMinimized = () => false;

export function FloatingActions() {
  const minimized = useSyncExternalStore(subscribe, getMinimized, getServerMinimized);

  const toggle = () => {
    localStorage.setItem(STORAGE_KEY, minimized ? "0" : "1");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8">
      <div className="relative flex flex-col items-center rounded-xl border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.03] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.04)] backdrop-blur-2xl backdrop-saturate-[1.8]">
        {/* travelling light around the border while minimized */}
        {minimized && (
          <>
            <span aria-hidden className="orbit-glow">
              <span className="orbit-ring" />
            </span>
            <span aria-hidden className="orbit-ring" />
          </>
        )}

        {/* soft accent haze behind the glass */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-xl opacity-60"
          style={{ background: "radial-gradient(80% 60% at 50% 0%, rgba(0,180,216,0.18), transparent 70%)" }}
        />

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            minimized ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          }`}
          aria-hidden={minimized}
        >
          <div className={`flex flex-col gap-1.5 ${minimized ? "overflow-hidden" : "overflow-visible"}`}>
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                aria-label={a.label}
                tabIndex={minimized ? -1 : undefined}
                {...(a.download ? { download: "" } : {})}
                {...(a.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group relative flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-white/75 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent/50 hover:bg-white/[0.08] hover:text-accent hover:shadow-[0_0_18px_rgba(0,180,216,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] focus-visible:border-accent/50 focus-visible:text-accent focus-visible:outline-none md:h-12 md:w-12"
              >
                {a.icon}
                <span className="pointer-events-none absolute right-full mr-4 hidden translate-x-2 whitespace-nowrap rounded-md border border-white/15 bg-white/[0.08] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
                  {a.label}
                </span>
              </a>
            ))}
            <div className="mx-auto my-0.5 h-px w-6 bg-white/15" />
          </div>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={minimized ? "Show contact shortcuts" : "Minimize contact shortcuts"}
          aria-expanded={!minimized}
          className="flex h-9 w-10 items-center justify-center rounded-md text-white/55 transition-colors duration-300 hover:bg-white/[0.08] hover:text-white focus-visible:text-white focus-visible:outline-none md:w-12"
        >
          {minimized ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M4 11h16v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8Z" />
              <path d="m4 11-.5-3.2a1 1 0 0 1 .8-1.1l13.8-2.4a1 1 0 0 1 1.2.8L19.6 8 4 11" />
              <path d="m8.5 6.3 2.4 3.2" />
              <path d="m13.4 5.4 2.4 3.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="m6 9 6 6 6-6" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
