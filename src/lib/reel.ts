import { reel } from "@/data/site";

/**
 * "player": sound on, native controls hidden (no seek bar / settings) —
 *   play/pause is driven by <ReelPlayer> through the embed's JS API.
 * "background": muted, looping, no controls — for use behind the hero.
 */
export function embedUrl(mode: "player" | "background" = "player", autoplay = true) {
  const ap = autoplay ? 1 : 0;
  if (reel.youtubeId) {
    const id = reel.youtubeId;
    return mode === "background"
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1&rel=0&disablekb=1`
      : `https://www.youtube-nocookie.com/embed/${id}?autoplay=${ap}&controls=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;
  }
  if (reel.vimeoId) {
    return mode === "background"
      ? `https://player.vimeo.com/video/${reel.vimeoId}?background=1&dnt=1`
      : `https://player.vimeo.com/video/${reel.vimeoId}?autoplay=${ap}&controls=0&dnt=1&title=0&byline=0&portrait=0`;
  }
  return null;
}
