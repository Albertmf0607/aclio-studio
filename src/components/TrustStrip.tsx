"use client";

const clients = [
  "Florea",
  "Dentae",
  "LogicGreen",
  "Audio-Equip",
  "Florea",
  "Dentae",
  "LogicGreen",
  "Audio-Equip",
  "Florea",
  "Dentae",
  "LogicGreen",
  "Audio-Equip",
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Clientes que confían en Aclio"
      className="relative border-y border-[var(--color-border)] py-10 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-8 h-[1px] bg-[var(--color-accent)]" />
          <span className="label-mono text-[var(--color-text-secondary)]">
            Confían en nosotros
          </span>
        </div>
      </div>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {clients.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex items-center gap-12 md:gap-16 px-6 md:px-8 shrink-0"
            >
              <span className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-500 display-tight whitespace-nowrap">
                {client}
              </span>
              <span
                className="text-[var(--color-accent)] text-2xl md:text-3xl shrink-0"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
