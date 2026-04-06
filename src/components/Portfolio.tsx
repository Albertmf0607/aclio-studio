"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    number: "01",
    year: "2025",
    title: "LogicGreen",
    category: "Tech · Sostenibilidad",
    image: "/portfolio/logicgreen.jpg",
    liveUrl: "https://logicgreen.vercel.app",
    challenge:
      "Una empresa de sostenibilidad necesitaba comunicar su tecnología de forma que inspirase, no que abrumase con datos.",
    solution:
      "Portal con visualizaciones en tiempo real, 3D de impacto ambiental y scroll narrativo que cuenta la historia del planeta. Una experiencia que se entiende de un vistazo.",
    result:
      "Portada en varios medios del sector. Tiempo medio en web multiplicado por cuatro.",
  },
  {
    number: "02",
    year: "2026",
    title: "Audio-Equip",
    category: "Automoción · Audio premium",
    image: "/portfolio/audio-equip.jpg",
    liveUrl: "https://audio-equip.vercel.app",
    challenge:
      "Taller especializado en audio de alta gama para coches, sin presencia digital que transmitiese su nivel técnico.",
    solution:
      "Web scroll-driven con vídeo cinematográfico del proceso de instalación, animaciones sincronizadas con el scroll y catálogo de servicios premium.",
    result:
      "Agenda llena semanas por adelantado. Consultas cualificadas multiplicadas por tres.",
  },
  {
    number: "03",
    year: "2025",
    title: "Florea",
    category: "E-commerce · Floristería",
    image: "/portfolio/florea.webp",
    liveUrl: "https://florea-smoky.vercel.app",
    challenge:
      "Una floristería artesanal necesitaba una tienda online que transmitiese el mismo cuidado que ponen en cada ramo.",
    solution:
      "Diseñamos un e-commerce editorial con fotografía a gran escala, tipografía serif y transiciones suaves. Catálogo dinámico, carrito en tiempo real y checkout optimizado.",
    result:
      "Conversión multiplicada casi por tres respecto a la web anterior. Tiempo medio en sitio triplicado.",
  },
];

export default function Portfolio() {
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

          const cards =
            sectionRef.current?.querySelectorAll<HTMLElement>(".case-card");
          if (!cards) return;

          gsap.set(cards, { autoAlpha: 0, y: 60 });

          cards.forEach((card) => {
            gsap.to(card, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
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
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div ref={headingRef} className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono text-[var(--color-accent)]">
              Casos recientes
            </span>
            <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
            <span className="label-mono text-[var(--color-text-muted)]">
              2025 / 2026
            </span>
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold text-[var(--color-text)] display-tight max-w-4xl">
            Proyectos que{" "}
            <span className="display-serif-accent display-serif">
              funcionan.
            </span>
          </h2>
        </div>

        {/* Case study cards */}
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {projects.map((project, i) => {
            const isReverse = i % 2 === 1;
            return (
              <article
                key={project.number}
                className={`case-card group grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center ${
                  isReverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Visual */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar ${project.title}`}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)] group-hover:border-[var(--color-border-hover)] transition-colors duration-500 block"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    fill
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority={i < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent opacity-40 pointer-events-none" />
                </a>

                {/* Content */}
                <div className="flex flex-col gap-6">
                  <div>
                    <div className="label-mono text-[var(--color-text-muted)] mb-3">
                      {project.category}
                    </div>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-[var(--color-text)] mb-2">
                      {project.title}
                    </h3>
                  </div>

                  {/* Challenge / Solution / Result */}
                  <div className="space-y-5">
                    <div>
                      <div className="label-mono text-[var(--color-text-muted)] mb-2">
                        Reto
                      </div>
                      <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>
                    <div>
                      <div className="label-mono text-[var(--color-text-muted)] mb-2">
                        Solución
                      </div>
                      <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                    <div>
                      <div className="label-mono text-[var(--color-accent)] mb-2">
                        Resultado
                      </div>
                      <p className="text-base text-[var(--color-text)] leading-relaxed font-medium">
                        {project.result}
                      </p>
                    </div>
                  </div>

                  {/* Link */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-500 pt-4 border-t border-[var(--color-border)] mt-4 w-fit"
                  >
                    <span className="label-mono">Visitar web</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
