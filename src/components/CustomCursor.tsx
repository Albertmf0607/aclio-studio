"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useGSAP(
    () => {
      // Nothing to animate on mount; we control via events
    },
    { scope: cursorRef }
  );

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;

    // Check for touch device
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      // Smooth follow via gsap.to for a lag effect
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(label, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onMouseEnterInteractive = () => {
      gsap.to(cursor, {
        width: 40,
        height: 40,
        borderColor: "rgba(59,130,246,0.6)",
        backgroundColor: "rgba(59,130,246,0.1)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onMouseLeaveInteractive = () => {
      gsap.to(cursor, {
        width: 12,
        height: 12,
        borderColor: "var(--color-text)",
        backgroundColor: "transparent",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(label, {
        autoAlpha: 0,
        duration: 0.2,
      });
    };

    const onMouseEnterPortfolio = () => {
      gsap.to(cursor, {
        width: 60,
        height: 60,
        borderColor: "rgba(59,130,246,0.6)",
        backgroundColor: "rgba(59,130,246,0.15)",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(label, {
        autoAlpha: 1,
        duration: 0.2,
      });
    };

    const onMouseLeavePortfolio = () => {
      onMouseLeaveInteractive();
    };

    window.addEventListener("mousemove", onMouseMove);

    // Delegate hover detection
    const interactiveSelectors = "a, button, [role='button'], input, textarea";
    const portfolioSelector = "[data-cursor='project']";

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const portfolioCard = target.closest(portfolioSelector);
      if (portfolioCard) {
        onMouseEnterPortfolio();
        return;
      }
      const interactive = target.closest(interactiveSelectors);
      if (interactive) {
        onMouseEnterInteractive();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const related = e.relatedTarget as HTMLElement | null;

      const portfolioCard = target.closest(portfolioSelector);
      if (portfolioCard && (!related || !portfolioCard.contains(related))) {
        onMouseLeavePortfolio();
        return;
      }

      const interactive = target.closest(interactiveSelectors);
      if (interactive && (!related || !interactive.contains(related))) {
        onMouseLeaveInteractive();
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={labelRef} className="custom-cursor-label">
        <span
          className="flex items-center justify-center rounded-full"
          style={{ width: 60, height: 60 }}
        >
          Ver
        </span>
      </div>
    </>
  );
}
