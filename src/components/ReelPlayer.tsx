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
  const watchUrl = reel.youtubeId
    ? `https://www.youtube.com/watch?v=${reel.youtubeId}`
    : reel.vimeoId
      ? `https://vimeo.com/${reel.vimeoId}`
      : null;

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
      {/* The click shield also covers the provider's logo (bottom-right). This link sits on
          top of that spot so clicking the logo still opens the video on its own site. */}
      {watchUrl && (
        <a
          href={watchUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch on ${isYouTube ? "YouTube" : "Vimeo"}`}
          title={`Watch on ${isYouTube ? "YouTube" : "Vimeo"}`}
          className="absolute bottom-0 right-0 h-16 w-44 rounded-tl-lg focus-visible:outline-2 focus-visible:outline-accent md:h-20 md:w-48"
        />
      )}
      {/* Same for YouTube's "More videos" button, just left of the logo (shown on wider
          players): it opens the channel's videos instead of the in-player panel. */}
      {isYouTube && reel.channel && (
        <a
          href={reel.channel}
          target="_blank"
          rel="noreferrer"
          aria-label="More videos on YouTube"
          title="More videos on YouTube"
          className="absolute bottom-0 right-48 hidden h-20 w-40 rounded-t-lg focus-visible:outline-2 focus-visible:outline-accent md:block"
        />
      )}
    </>
  );
}
