"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Portales inmersivos",
    subtitle: "La marca como experiencia",
    description:
      "Webs narrativas con scroll cinematográfico, 3D e interacción. Pensadas para marcas premium que quieren convertir cada visita en un momento memorable.",
    deliverables: [
      "Diseño a medida sin plantillas",
      "Animación cinematográfica",
      "Experiencias 3D inmersivas",
      "Scroll narrativo con ritmo",
      "Perfecto en móvil y desktop",
    ],
  },
  {
    number: "02",
    title: "Producto digital",
    subtitle: "Plataformas, portales y dashboards",
    description:
      "Plataformas web completas con área privada, gestión de usuarios, pagos y lógica de negocio. Desde una landing hasta un producto que escala contigo.",
    deliverables: [
      "Área privada para tus usuarios",
      "Gestión y pagos integrados",
      "Panel de administración",
      "Preparado para escalar",
      "Mantenimiento sencillo",
    ],
  },
  {
    number: "03",
    title: "Brand digital",
    subtitle: "Identidad que vive en la web",
    description:
      "Rediseño completo de tu presencia digital: web, sistema visual y guía de uso. Todo coherente, todo escalable, todo tuyo.",
    deliverables: [
      "Sistema visual completo",
      "Web coherente con tu marca",
      "Guía de uso clara",
      "Paleta y tipografía",
      "Directrices de movimiento",
    ],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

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

          gsap.set(headingRef.current, { autoAlpha: 0, y: 40 });
          gsap.to(headingRef.current, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
            },
          });

          const blocks =
            sectionRef.current?.querySelectorAll<HTMLElement>(".service-block");
          if (!blocks || blocks.length === 0) return;

          gsap.set(blocks, { autoAlpha: 0, y: 50 });

          blocks.forEach((block) => {
            gsap.to(block, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: block,
                start: "top 85%",
              },
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div ref={headingRef} className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono text-[var(--color-accent)]">
              Qué construimos
            </span>
            <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold text-[var(--color-text)] display-tight max-w-4xl">
            Tres formas de{" "}
            <span className="display-serif-accent display-serif">
              dejar huella.
            </span>
          </h2>
        </div>

        {/* Services stack */}
        <div>
          <div className="h-[1px] bg-[var(--color-border)]" />

          {services.map((service) => (
            <article
              key={service.number}
              className="service-block group py-14 md:py-20 border-b border-[var(--color-border)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                {/* Number */}
                <div className="md:col-span-2">
                  <span className="font-mono text-5xl md:text-6xl font-bold text-[var(--color-accent)] block">
                    {service.number}
                  </span>
                </div>

                {/* Title + description */}
                <div className="md:col-span-6">
                  <div className="label-mono text-[var(--color-text-muted)] mb-3">
                    {service.subtitle}
                  </div>
                  <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-[var(--color-text)] mb-6 group-hover:translate-x-1 transition-transform duration-500">
                    {service.title}
                  </h3>
                  <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="md:col-span-4">
                  <div className="label-mono text-[var(--color-text-muted)] mb-4">
                    Entregables
                  </div>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm md:text-base text-[var(--color-text-secondary)]"
                      >
                        <Check
                          size={16}
                          className="text-[var(--color-accent)] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="mt-8 md:mt-10 md:col-start-3">
                <div className="inline-flex items-center gap-3 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-500">
                  <span className="label-mono">Empezar proyecto</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
