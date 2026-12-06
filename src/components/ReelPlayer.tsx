"use client";

import { useEffect, useRef, useState } from "react";
import { reel } from "@/data/site";
import { embedUrl } from "@/lib/reel";

/**
 * Demo reel embed with the provider's controls hidden.
 * The only control is a play/pause toggle; clicking anywhere on the video toggles too.
 */
export function ReelPlayer({ title, autoplay = false }: { title: string; autoplay?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(autoplay);
  const src = embedUrl("player", autoplay);
  const isYouTube = Boolean(reel.youtubeId);

  // Keep the button in sync with the real player state (e.g. when the video ends).
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      let data: unknown = e.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const d = data as { event?: string; info?: { playerState?: number }; method?: string };
      if (isYouTube && d.event === "infoDelivery" && typeof d.info?.playerState === "number") {
        // 1 = playing, 3 = buffering; everything else counts as not playing
        setPlaying(d.info.playerState === 1 || d.info.playerState === 3);
      }
      if (!isYouTube && (d.event === "play" || d.event === "pause" || d.event === "ended")) {
        setPlaying(d.event === "play");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [isYouTube]);

  const post = (msg: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(msg), "*");

  const onLoad = () => {
    if (isYouTube) post({ event: "listening", id: 1, channel: "widget" });
    else ["play", "pause", "ended"].forEach((value) => post({ method: "addEventListener", value }));
  };

  const toggle = () => {
    const next = !playing;
    if (isYouTube) post({ event: "command", func: next ? "playVideo" : "pauseVideo", args: [] });
    else post({ method: next ? "play" : "pause" });
    setPlaying(next);
  };

  if (!src) return null;

  return (
    <>
      <iframe
        ref={frame}
        src={src}
        title={title}
        onLoad={onLoad}
        allow="autoplay; encrypted-media; picture-in-picture"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {/* Click shield: blocks the embed's own UI so play/pause is the only interaction */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause reel" : "Play reel"}
        className="group absolute inset-0 flex items-end justify-start p-5 md:p-8"
      >
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-black/50 text-white backdrop-blur-sm transition group-hover:border-accent group-hover:text-accent md:h-14 md:w-14 ${
            playing ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : "opacity-100"
          }`}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          )}
        </span>
      </button>
    </>
  );
}
