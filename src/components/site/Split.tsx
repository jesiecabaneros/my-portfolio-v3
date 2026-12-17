// Splits text into spans so GSAP can animate per character or per word.
export function Split({ text, by = "char", className = "" }: { text: string; by?: "char" | "word"; className?: string }) {
  const parts = by === "char" ? text.split("") : text.split(" ");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className={`inline-block ${by} ${className}`} style={{ willChange: "transform" }}>
          {p === " " ? " " : p}
          {by === "word" && i < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/** Wraps a line in an overflow mask so its child can slide up from below. */
export function MaskLine({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <span className="mask-inner block">{children}</span>
    </span>
  );
}
