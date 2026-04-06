"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const testimonials = [
  {
    quote:
      "Aclio no hizo una web. Hizo que nuestra floristería se sintiese online igual de artesanal que en persona. La conversión se multiplicó por casi tres.",
    name: "María López",
    role: "Fundadora",
    company: "Florea",
    initials: "ML",
  },
  {
    quote:
      "Entendieron lo que queríamos antes incluso de que supiéramos explicarlo. El portal del paciente funciona solo. El equipo de Aclio es otro nivel.",
    name: "Dr. Carlos Ruiz",
    role: "Director médico",
    company: "Dentae",
    initials: "CR",
  },
  {
    quote:
      "Nos entregaron un portal que impresionó a todos los que entran. Pasamos de no tener presencia digital a tener la agenda llena. Otro nivel de trabajo.",
    name: "Carlos Martínez",
    role: "CEO",
    company: "Audio-Equip",
    initials: "CM",
  },
];

export default function Testimonials() {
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

          gsap.set(items, { autoAlpha: 0, y: 50 });

          ScrollTrigger.batch(items, {
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.15,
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
      id="testimonios"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52 bg-[var(--color-bg-elevated)]/30"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="mb-20 md:mb-24" data-reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono text-[var(--color-accent)]">
              Lo que dicen
            </span>
            <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold text-[var(--color-text)] display-tight max-w-4xl">
            Palabras de las{" "}
            <span className="display-serif-accent display-serif">
              personas
            </span>{" "}
            detrás de cada proyecto.
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-8 md:p-10 flex flex-col hover:border-[var(--color-border-hover)] transition-colors duration-500"
              data-reveal
            >
              <Quote
                size={32}
                className="text-[var(--color-accent)] opacity-40 mb-6"
                aria-hidden="true"
              />

              <blockquote className="flex-1 text-base md:text-lg text-[var(--color-text)] leading-relaxed mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="h-[1px] bg-[var(--color-border)] mb-6" />

              <figcaption className="flex items-center gap-4">
                <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[var(--color-accent-dim)] border border-[rgba(59,130,246,0.3)] font-mono text-sm font-bold text-[var(--color-accent)]">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--color-text)]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[var(--color-text-muted)]">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
