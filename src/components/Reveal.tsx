import type { ElementType, ReactNode } from "react";
import { useRevealOnScroll } from "./useReveal";

/**
 * Wraps content so it rises into view the first time it's scrolled to.
 * Content is always in the DOM — only opacity/transform animate — so it stays
 * readable for screen readers and if JS or IntersectionObserver is unavailable.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  /** Stagger in ms. */
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
