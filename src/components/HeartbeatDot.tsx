/** Accent dot that beats like a heart, with a ripple on each beat (see .heartbeat in globals.css). */
export function HeartbeatDot({ className = "h-2.5 w-2.5" }: { className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`} aria-hidden>
      <span className="heartbeat-ring absolute inset-0 rounded-full bg-accent" />
      <span className="heartbeat absolute inset-0 rounded-full bg-accent shadow-[0_0_16px_4px_rgba(0,180,216,0.6)]" />
    </span>
  );
}
