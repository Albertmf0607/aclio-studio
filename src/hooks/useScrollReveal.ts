"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Hook reutilizable para scroll-reveal animations.
 * Usa IntersectionObserver para detectar cuando un elemento entra en viewport
 * y le anade la clase "visible" para activar la animacion CSS.
 *
 * Respeta prefers-reduced-motion automaticamente.
 *
 * Uso:
 *   const sectionRef = useScrollReveal();
 *   return <section ref={sectionRef} className="reveal-section">...</section>;
 *
 * CSS requerido en globals.css:
 *   .reveal-section { opacity: 0; transform: translateY(24px); transition: ... }
 *   .reveal-section.visible { opacity: 1; transform: translateY(0); }
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    []
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      element.classList.add("visible");
      return;
    }

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    });

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [handleIntersection]);

  return ref;
}
