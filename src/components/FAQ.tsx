"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const faqs = [
  {
    question: "¿Cuánto tarda un proyecto de Aclio?",
    answer:
      "Depende del proyecto. Hemos entregado portales completos en una semana y otros mucho más complejos han llevado varios meses. Lo que sí te garantizamos es un roadmap claro desde el primer día para que sepas exactamente cuándo tendrás cada cosa.",
  },
  {
    question: "¿Cuánto cuesta trabajar con vosotros?",
    answer:
      "Cada proyecto se cotiza a medida porque no trabajamos con plantillas. El precio depende del alcance: tipos de pantallas, animaciones, integraciones y lógica de negocio. Te damos presupuesto cerrado tras el discovery inicial, sin sorpresas.",
  },
  {
    question: "¿De quién es el código cuando termina el proyecto?",
    answer:
      "Tuyo, siempre. Al final del proyecto te entregamos todo el código, los accesos y la documentación. Nunca te atamos a nuestro estudio: si mañana decides seguir con otro equipo, puedes hacerlo sin fricción.",
  },
  {
    question: "¿Qué pasa después del lanzamiento?",
    answer:
      "Incluimos 14 días de soporte post-lanzamiento sin coste adicional. Después ofrecemos contratos de mantenimiento opcionales (updates, performance monitoring, nuevas features) o puedes seguir tú — te dejamos el código 100% documentado.",
  },
  {
    question: "¿Trabajáis con marcas pequeñas o solo con grandes?",
    answer:
      "Trabajamos con marcas ambiciosas, independientemente de su tamaño. Hemos hecho proyectos para startups que acababan de cerrar ronda y para empresas consolidadas. Lo que importa es que el proyecto tenga espacio para hacer algo memorable.",
  },
  {
    question: "¿Podéis integrar vuestro trabajo con los sistemas que ya uso?",
    answer:
      "Sí. Conectamos tu nuevo portal con tu tienda, CRM, sistema de reservas o cualquier herramienta que ya estés usando. Si tienes algo a medida, construimos la integración. Tú sigues trabajando con lo que ya conoces; nosotros hacemos que todo funcione como una sola cosa.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

          gsap.set(items, { autoAlpha: 0, y: 30 });

          ScrollTrigger.batch(items, {
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.08,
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
      id="faq"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="mb-16 md:mb-24 text-center" data-reveal>
          <div className="flex items-center gap-4 justify-center mb-8">
            <div className="h-[1px] w-12 bg-[var(--color-border)]" />
            <span className="label-mono text-[var(--color-accent)]">
              Preguntas frecuentes
            </span>
            <div className="h-[1px] w-12 bg-[var(--color-border)]" />
          </div>
          <h2 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold text-[var(--color-text)] display-tight">
            Lo que{" "}
            <span className="display-serif-accent display-serif">
              siempre
            </span>{" "}
            nos preguntan.
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                className="faq-item"
                data-open={isOpen}
                data-reveal
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-baseline gap-6">
                    <span className="font-mono text-xs text-[var(--color-text-muted)] shrink-0 hidden md:inline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg md:text-2xl font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                      {faq.question}
                    </span>
                  </span>
                  <span className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    <ChevronDown size={16} className="faq-chevron" />
                  </span>
                </button>
                <div className="faq-content">
                  <div className="faq-content-inner">
                    <p className="pb-6 md:pb-8 md:pl-12 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
