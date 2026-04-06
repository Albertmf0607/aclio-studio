"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const links = [
  { label: "Estudio", href: "#estudio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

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

          const showAnim = gsap
            .from(headerRef.current, {
              yPercent: -100,
              paused: true,
              duration: 0.3,
              ease: "power2.out",
            })
            .progress(1);

          ScrollTrigger.create({
            start: "top top",
            end: "max",
            onUpdate: (self) => {
              if (self.direction === -1) {
                showAnim.play();
              } else {
                showAnim.reverse();
              }
            },
          });

          ScrollTrigger.create({
            start: "50px top",
            end: "max",
            toggleClass: {
              targets: headerRef.current,
              className: "nav-scrolled",
            },
          });
        }
      );
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500 [&.nav-scrolled]:bg-[#050507]/80 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:border-b [&.nav-scrolled]:border-[rgba(255,255,255,0.06)]"
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-[var(--color-text)] hover:text-[var(--color-text-secondary)] transition-colors duration-300"
        >
          aclio
        </a>

        {/* Links — desktop */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA — desktop */}
        <a
          href="#contacto"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] hover:border-[var(--color-accent)] px-5 py-2 text-[13px] font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors duration-300"
        >
          Empezar proyecto
          <ArrowUpRight size={14} />
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#050507]/95 backdrop-blur-xl border-t border-[rgba(255,255,255,0.06)]">
          <div className="px-6 py-8 flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              Empezar proyecto
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
