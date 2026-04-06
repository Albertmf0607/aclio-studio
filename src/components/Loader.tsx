"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions!;

          if (reduceMotion) {
            gsap.set(containerRef.current, { autoAlpha: 0 });
            onComplete();
            return;
          }

          const tl = gsap.timeline({
            onComplete: () => onComplete(),
          });

          // Text scales in and fades
          tl.fromTo(
            textRef.current,
            { scale: 1.2, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.8,
              ease: "power3.out",
            }
          );

          // Hold
          tl.to(textRef.current, { duration: 0.4 });

          // Slide the whole loader up
          tl.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power3.inOut",
          });
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-bg)]"
    >
      <span
        ref={textRef}
        className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text)]"
      >
        aclio
      </span>
    </div>
  );
}
