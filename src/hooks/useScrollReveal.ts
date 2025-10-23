"use client";
import { useEffect, useRef } from "react";

export const useScrollReveal = (visibleClass = "visible", threshold = 0.1) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(visibleClass);
        } else {
          el.classList.remove(visibleClass);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [visibleClass, threshold]);

  return ref;
};
