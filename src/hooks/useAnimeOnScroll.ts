"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";

type AnimeParams = {
  translateY?: number[];
  opacity?: number[];
  duration?: number;
  delay?: number | ((el: HTMLElement, i: number) => number);
  easing?: string;
};

export function useAnimeOnScroll<T extends HTMLElement>(
  extraParams: AnimeParams = {},
  options?: { threshold?: number; stagger?: number },
) {
  const ref = useRef<T>(null);
  const threshold = options?.threshold ?? 0.1;
  const stagger = options?.stagger ?? 50;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(el.children, {
            translateY: [40, 0],
            opacity: [0, 1],
            duration: 600,
            delay: (_el: unknown, i: number) => i * stagger,
            easing: "easeOutExpo",
            ...extraParams,
          });
          observer.unobserve(el);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [extraParams, stagger, threshold]);

  return ref;
}
