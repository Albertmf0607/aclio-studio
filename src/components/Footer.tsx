import { Mail, MessageCircle } from "lucide-react";
import type { SVGProps } from "react";

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

const columns = [
  {
    title: "Estudio",
    links: [
      { label: "Somos Aclio", href: "#estudio" },
      { label: "Proceso", href: "#proceso" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Testimonios", href: "#testimonios" },
    ],
  },
  {
    title: "Servicios",
    links: [
      { label: "Portales inmersivos", href: "#servicios" },
      { label: "Producto digital", href: "#servicios" },
      { label: "Brand digital", href: "#servicios" },
      { label: "Preguntas frecuentes", href: "#faq" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "albert@aclio.es", href: "mailto:albert@aclio.es" },
      { label: "WhatsApp", href: "https://wa.me/34600000000" },
      { label: "Formulario", href: "#contacto" },
    ],
  },
];

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/company/aclio" },
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/aclio.studio" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/aclio" },
  { icon: Mail, label: "Email", href: "mailto:albert@aclio.es" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/34600000000" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-20 md:pt-28 pb-10">
        {/* Top row — manifesto + columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-24">
          {/* Brand + manifesto */}
          <div className="lg:col-span-5">
            <a
              href="#"
              className="inline-block text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-text)] mb-6"
            >
              aclio
            </a>
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-md mb-8">
              Estudio de experiencias digitales inmersivas. No construimos
              webs: construimos portales. Barcelona, desde 2020.
            </p>

            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-300"
                  >
                    <Icon width={16} height={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Columns */}
          <nav
            className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12"
            aria-label="Navegación del pie"
          >
            {columns.map((col) => (
              <div key={col.title}>
                <div className="label-mono text-[var(--color-text-muted)] mb-5">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Huge brand mark */}
        <div
          className="select-none pointer-events-none mb-12 md:mb-16"
          aria-hidden="true"
        >
          <div className="text-[clamp(5rem,22vw,20rem)] font-extrabold text-[var(--color-text-muted)]/30 leading-[0.8] tracking-[-0.05em] text-center">
            aclio
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[11px] text-[var(--color-text-muted)] tracking-wide">
            © {new Date().getFullYear()} Aclio · Hecho con craft en Barcelona
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-mono text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors tracking-wide"
            >
              Privacidad
            </a>
            <a
              href="#"
              className="font-mono text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors tracking-wide"
            >
              Aviso legal
            </a>
            <a
              href="#contacto"
              className="font-mono text-[11px] text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors tracking-wide"
            >
              Empezar proyecto →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
