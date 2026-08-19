// PROTOTYPE — throwaway. Shared by all hero variants.
// Drop the real headshot at  public/profile.jpg  (portrait, ideally >=800px wide).
// Until then this falls back to an initials tile so layouts stay judgeable.
import { useState } from "react";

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
        className={`flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/30 via-sky-500/20 to-fuchsia-500/30 ${className}`}
        aria-label="Jesie Cabaneros"
      >
        <div className="text-center leading-none">
          <div
            className={
              compact
                ? "text-[11px] font-semibold text-white/90"
                : "text-5xl font-semibold tracking-tight text-white/90"
            }
          >
            JC
          </div>
          {!compact && (
            <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50">
              add public/profile.jpg
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={PHOTO_SRC}
      alt="Jesie Cabaneros"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
