// PROTOTYPE — throwaway variant switcher.
// Hidden in production builds so a stray merge can never ship it.
import { useEffect } from "react";

export type VariantKey = "A" | "B" | "C";

export function readVariant(): VariantKey {
  const v = new URLSearchParams(window.location.search).get("variant")?.toUpperCase();
  return v === "B" || v === "C" ? (v as VariantKey) : "A";
}

export function setVariant(v: VariantKey) {
  const url = new URL(window.location.href);
  url.searchParams.set("variant", v);
  window.history.replaceState({}, "", url);
  window.dispatchEvent(new Event("pt-variant"));
}

const KEYS: VariantKey[] = ["A", "B", "C"];

export function PrototypeSwitcher({
  current,
  names,
}: {
  current: VariantKey;
  names: Record<VariantKey, string>;
}) {
  const cycle = (dir: 1 | -1) => {
    const i = KEYS.indexOf(current);
    setVariant(KEYS[(i + dir + KEYS.length) % KEYS.length]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") cycle(-1);
      if (e.key === "ArrowRight") cycle(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-[9999] flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/10 bg-white/95 px-1.5 py-1.5 text-black shadow-2xl backdrop-blur">
      <button
        onClick={() => cycle(-1)}
        aria-label="Previous variant"
        className="h-8 w-8 rounded-full text-lg leading-none transition hover:bg-black/10"
      >
        ‹
      </button>
      <span className="px-3 text-xs font-medium tabular-nums whitespace-nowrap">
        {current} — {names[current]}
        <span className="ml-2 text-black/40">prototype</span>
      </span>
      <button
        onClick={() => cycle(1)}
        aria-label="Next variant"
        className="h-8 w-8 rounded-full text-lg leading-none transition hover:bg-black/10"
      >
        ›
      </button>
    </div>
  );
}
