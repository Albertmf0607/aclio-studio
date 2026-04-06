"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Send,
  Mail,
  Clock,
  ShieldCheck,
  MessageCircle,
  Check,
} from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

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
            start: "top 80%",
          });
        }
      );
    },
    { scope: sectionRef }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: formState.name,
          email: formState.email,
          telefono: formState.phone,
          mensaje: formState.message,
        }),
      });

      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError(true);
      if (formRef.current) {
        formRef.current.classList.remove("shake");
        void formRef.current.offsetWidth;
        formRef.current.classList.add("shake");
      }
    } finally {
      setLoading(false);
    }
  };

  const infoBadges = [
    {
      icon: Mail,
      title: "Email directo",
      desc: "albert@aclio.es",
      href: "mailto:albert@aclio.es",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      desc: "Respuesta en el día",
      href: "https://wa.me/34600000000",
    },
    {
      icon: Clock,
      title: "Respuesta rápida",
      desc: "En menos de 24 horas",
      href: null,
    },
    {
      icon: ShieldCheck,
      title: "Sin compromiso",
      desc: "Primera llamada gratis",
      href: null,
    },
  ];

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-32 md:py-44 lg:py-52 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Heading */}
        <div className="mb-16 md:mb-24 max-w-4xl" data-reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono text-[var(--color-accent)]">
              Contacto
            </span>
            <div className="flex-1 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-extrabold text-[var(--color-text)] display-tight mb-8">
            Cuando quieras,{" "}
            <span className="display-serif-accent display-serif">
              empezamos.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            Cuéntanos qué tienes en mente. Te respondemos en menos de 24 horas
            con una primera valoración y siguiente paso.
          </p>
        </div>

        {/* Form + info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-3" data-reveal>
            {submitted ? (
              <div className="rounded-2xl border border-[var(--color-success)]/30 bg-[var(--color-bg-elevated)] p-10 md:p-14 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 mb-6">
                  <Check
                    size={28}
                    className="text-[var(--color-success)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] mb-3">
                  Mensaje enviado
                </h3>
                <p className="text-base text-[var(--color-text-secondary)] max-w-md mx-auto">
                  Te respondemos en menos de 24 horas. Mientras tanto, puedes
                  ver más proyectos en el portfolio.
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/60 backdrop-blur-sm p-6 md:p-10 space-y-6"
                noValidate
              >
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-4 py-3 text-sm text-[var(--color-danger)]"
                  >
                    Error al enviar el mensaje. Inténtalo de nuevo o escríbenos
                    a{" "}
                    <a
                      href="mailto:albert@aclio.es"
                      className="underline hover:text-[var(--color-accent)]"
                    >
                      albert@aclio.es
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="form-label">
                      Nombre
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="form-input"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="form-input"
                      placeholder="tu@empresa.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="form-label">
                    Teléfono{" "}
                    <span className="text-[var(--color-text-subtle)]">
                      (opcional)
                    </span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    className="form-input"
                    placeholder="+34 600 000 000"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="form-label">
                    Cuéntanos tu proyecto
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="form-input resize-none"
                    placeholder="Qué tienes en mente, en qué fase estás, qué referencias te gustan…"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none hover:shadow-[0_0_32px_rgba(59,130,246,0.4)]"
                >
                  {loading ? (
                    "Enviando…"
                  ) : (
                    <>
                      Enviar mensaje
                      <Send
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </>
                  )}
                </button>

                <p className="text-xs text-[var(--color-text-muted)] text-center">
                  Al enviar aceptas que nos pongamos en contacto contigo. No
                  usamos tus datos para nada más.
                </p>
              </form>
            )}
          </div>

          {/* Info sidebar */}
          <aside className="lg:col-span-2 space-y-4" data-reveal>
            {infoBadges.map((badge) => {
              const Icon = badge.icon;
              const content = (
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/40 p-6 transition-all duration-300 hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-elevated)]/80 group">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-accent-dim)] border border-[rgba(59,130,246,0.2)] shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon
                        size={18}
                        className="text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--color-text)]">
                        {badge.title}
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                        {badge.desc}
                      </div>
                    </div>
                  </div>
                </div>
              );
              return badge.href ? (
                <a
                  key={badge.title}
                  href={badge.href}
                  target={badge.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    badge.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={badge.title}>{content}</div>
              );
            })}

            {/* Included perks */}
            <div className="rounded-xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-accent-dim)] to-transparent p-6">
              <div className="label-mono text-[var(--color-accent)] mb-4">
                Qué incluye la primera llamada
              </div>
              <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                {[
                  "Análisis de tu proyecto",
                  "Referencias y dirección visual",
                  "Roadmap orientativo",
                  "Presupuesto sin compromiso",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={14}
                      className="text-[var(--color-accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
