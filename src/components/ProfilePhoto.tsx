import { useState } from "react";

/** Headshot lives at public/profile.jpg. Falls back to an initials tile if absent. */
export const PHOTO_SRC = "/profile.jpg";

export function ProfilePhoto({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label="Jesie Cabaneros"
        className={`flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/30 via-sky-500/20 to-fuchsia-500/30 ${className}`}
      >
        <span
          className={
            compact
              ? "text-[11px] font-semibold leading-none text-white/90"
              : "text-4xl font-semibold leading-none tracking-tight text-white/90"
          }
        >
          JC
        </span>
      </div>
    );
  }

  return (
    <img
      src={PHOTO_SRC}
      alt="Jesie Cabaneros"
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
