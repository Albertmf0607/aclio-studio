"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    number: "01",
    label: "Fase 01",
    title: "Discovery",
    description:
      "Entendemos tu marca, tu negocio y tus objetivos. Definimos tono, referencias y alcance. Al final: brief, moodboard y roadmap.",
  },
  {
    number: "02",
    label: "Fase 02",
    title: "Diseño",
    description:
      "Diseñamos el sistema visual, la arquitectura y cada pantalla. Iteramos contigo hasta que la dirección visual es exacta.",
  },
  {
    number: "03",
    label: "Fase 03",
    title: "Desarrollo",
    description:
      "Construimos tu portal con animación, 3D e interacción a medida. Revisiones contigo cada pocos días y entorno de pruebas accesible desde el primer día.",
  },
  {
    number: "04",
    label: "Fase 04",
    title: "Lanzamiento",
    description:
      "Pruebas finales, SEO, analíticas, dominio y puesta en producción. Post-lanzamiento: soporte incluido las primeras semanas.",
  },
];

export default function Process() {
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
          if (!items) return;

          gsap.set(items, { autoAlpha: 0, y: 40 });

          ScrollTrigger.batch(items, {
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.1,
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
      id="proceso"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52 bg-[var(--color-bg-elevated)]/30"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="mb-20 md:mb-28" data-reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono text-[var(--color-accent)]">
              Proceso
            </span>
            <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold text-[var(--color-text)] display-tight max-w-4xl">
            De la idea al lanzamiento,{" "}
            <span className="display-serif-accent display-serif">
              a tu ritmo.
            </span>
          </h2>
          <p className="mt-8 text-lg text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
            Un proceso probado, transparente y colaborativo. El mismo método
            para cada proyecto, adaptado a lo que tu negocio necesita. Hemos
            entregado portales en una semana y otros en varios meses.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative"
              data-reveal
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-[calc(100%-1rem)] right-0 h-[1px] bg-gradient-to-r from-[var(--color-border-hover)] to-transparent"
                  aria-hidden="true"
                />
              )}

              <div className="relative h-full flex flex-col pr-4">
                {/* Number + dot */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]">
                    <span className="font-mono text-base font-bold text-[var(--color-accent)]">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Phase label */}
                <div className="label-mono text-[var(--color-text-muted)] mb-3">
                  {step.label}
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] mb-4 tracking-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
