"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export default function Hero({ ready }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions!;

          const targets = [
            line1Ref.current,
            line2Ref.current,
            line3Ref.current,
            subtitleRef.current,
            scrollIndicatorRef.current,
          ];

          if (reduceMotion) {
            gsap.set(targets, { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.set(targets, { autoAlpha: 0, y: 60 });

          const tl = gsap.timeline({ delay: 0.1 });

          tl.to(line1Ref.current, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          });

          tl.to(
            line2Ref.current,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.7"
          );

          tl.to(
            line3Ref.current,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.7"
          );

          tl.to(
            subtitleRef.current,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.5"
          );

          tl.to(
            scrollIndicatorRef.current,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
            },
            "-=0.4"
          );

          // Scroll-out fade
          gsap.to(targets, {
            autoAlpha: 0,
            y: -80,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          // Background parallax
          gsap.to(bgLayerRef.current, {
            autoAlpha: 0.3,
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      );
    },
    { scope: containerRef, dependencies: [ready] }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-32 md:pt-40 pb-12 md:pb-16 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      {/* Background dot grid */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-[1400px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-center">
        {/* Headline — 3 lines with serif/sans mix */}
        <h1 className="mb-8 md:mb-12">
          <span
            ref={line1Ref}
            className="block text-[clamp(3rem,9vw,9rem)] font-extrabold text-[var(--color-text)] display-tight"
          >
            No construimos
          </span>
          <span
            ref={line2Ref}
            className="block text-[clamp(3rem,9vw,9rem)] text-[var(--color-text-muted)] display-tight"
          >
            webs estáticas.
          </span>
          <span
            ref={line3Ref}
            className="block text-[clamp(3.5rem,10vw,11rem)] display-serif-accent display-serif mt-2 md:mt-4"
          >
            Construimos portales.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="max-w-2xl text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed"
        >
          Diseñamos y desarrollamos experiencias digitales inmersivas con
          animación cinematográfica, 3D e interacción real. Cada proyecto es
          una puerta que se abre cuando alguien llega.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="max-w-[1400px] w-full mx-auto relative z-10 flex justify-end mt-12 md:mt-0">
        <div
          ref={scrollIndicatorRef}
          className="flex items-center gap-3 text-[var(--color-text-muted)]"
        >
          <ArrowDown size={14} className="animate-bounce" aria-hidden="true" />
          <span className="label-mono">Desliza</span>
        </div>
      </div>
    </section>
  );
}
