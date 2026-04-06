"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions!;
          if (reduceMotion) return;

          const items =
            sectionRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
          if (!items || items.length === 0) return;

          gsap.set(items, { autoAlpha: 0, y: 50 });

          ScrollTrigger.batch(items, {
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.out",
              });
            },
            start: "top 85%",
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="estudio"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 md:mb-24" data-reveal>
          <span className="label-mono text-[var(--color-accent)]">
            Somos Aclio
          </span>
          <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
        </div>

        {/* Manifesto grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Left: heading */}
          <div className="md:col-span-5" data-reveal>
            <h2 className="text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold text-[var(--color-text)] display-tight">
              Un estudio para marcas que quieren{" "}
              <span className="display-serif-accent display-serif">
                dejar huella.
              </span>
            </h2>
          </div>

          {/* Right: paragraphs */}
          <div className="md:col-span-7 md:pt-4 space-y-6" data-reveal>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed">
              Somos <span className="text-[var(--color-text)]">Aclio</span>, un
              equipo con más de{" "}
              <span className="text-[var(--color-text)]">
                cinco años en el sector tecnológico
              </span>{" "}
              construyendo producto digital. Llevamos años viendo cómo la
              mayoría de agencias entregan webs que podrían ser un PDF
              maquetado: bonitas, estáticas, olvidables.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed">
              Nosotros hacemos lo contrario. Construimos{" "}
              <em className="text-[var(--color-text)] not-italic font-medium">
                portales
              </em>{" "}
              — experiencias con animación cinematográfica, 3D, interacción
              real y ritmo narrativo. Webs en las que el usuario no navega,{" "}
              <em className="text-[var(--color-text)] not-italic font-medium">
                entra
              </em>
              .
            </p>
            <p className="text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Trabajamos desde Barcelona con clientes de toda España y
              Latinoamérica. Nos importa el detalle y odiamos las plantillas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
