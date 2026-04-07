"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Scroll-reveal hook using IntersectionObserver.
 * Adds `data-revealed="true"` when the element enters the viewport.
 * CSS handles the actual animation via `.reveal-*` classes.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15,
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-revealed", "true");
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/**
 * Batch-reveal: observes a container, and when it enters viewport,
 * staggers `data-revealed` on all children with `.reveal-child`.
 */
export function useRevealChildren<T extends HTMLElement = HTMLDivElement>(
  staggerMs = 120,
  threshold = 0.1,
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const children = container.querySelectorAll(".reveal-child");
          children.forEach((child, i) => {
            setTimeout(() => {
              child.setAttribute("data-revealed", "true");
            }, i * staggerMs);
          });
          observer.unobserve(container);
        }
      },
      { threshold, rootMargin: "0px 0px -20px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [staggerMs, threshold]);

  return ref;
}
