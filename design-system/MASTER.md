# MASTER.md — Aclio Studio

> Estudio de experiencias digitales inmersivas. Awwwards-level quality.
> **Positioning:** No construimos webs. Construimos portales.

---

## Brand

- **Nombre**: Aclio
- **Tagline**: Estudio de experiencias digitales inmersivas
- **Manifiesto**: Las agencias hacen webs estáticas. Nosotros construimos experiencias — animación cinematográfica, 3D, interacción, sensación de estar *dentro* de la marca.
- **Voz**: "Nosotros" (empresa, equipo con +5 años en tecnología)
- **Tono**: Confiado, técnico, ambicioso, con carácter editorial
- **Idioma**: Español
- **Target**: Marcas que quieren dejar de ser un PDF navegable
- **Nivel de animación**: Cinematic (GSAP + ScrollTrigger + SplitText)
- **Ubicación**: Barcelona

---

## Color Palette

| Token | Value | Uso |
|-------|-------|-----|
| `--color-bg` | `#050507` | Background principal (deeper black) |
| `--color-bg-elevated` | `#0c0c10` | Cards, secciones elevadas |
| `--color-surface` | `#12121a` | Inputs, elementos interactivos |
| `--color-surface-hover` | `#1a1a24` | Hover de surfaces |
| `--color-border` | `rgba(255,255,255,0.08)` | Bordes sutiles |
| `--color-border-hover` | `rgba(255,255,255,0.16)` | Bordes hover |
| `--color-text` | `#f4f4f7` | Texto principal |
| `--color-text-secondary` | `#9898a5` | Texto secundario |
| `--color-text-muted` | `#55555e` | Texto terciario, labels |
| `--color-text-subtle` | `#33333a` | Placeholders, disabled |
| `--color-accent` | `#3b82f6` | Accent azul eléctrico — CTAs, highlights |
| `--color-accent-hover` | `#60a5fa` | Accent hover (más claro) |
| `--color-accent-dim` | `rgba(59,130,246,0.1)` | Accent background sutil |
| `--color-accent-glow` | `rgba(59,130,246,0.25)` | Glow effects |
| `--color-success` | `#22c55e` | Form success |
| `--color-danger` | `#ef4444` | Form error |

### Contraste
- Texto principal sobre bg: ~17:1 (AAA)
- Texto secundario sobre bg: ~7:1 (AAA)
- Accent sobre bg: 4.8:1 (AA)

---

## Typography

### Font families
- **Display (serif editorial)**: Fraunces — headlines cinematográficas, palabras clave del hero
- **Sans**: Inter — body, headings secundarios, UI
- **Mono**: JetBrains Mono — labels, numeración, meta info

### Type Scale

| Rol | Font | Weight | Size (mobile) | Size (desktop) |
|-----|------|--------|---------------|----------------|
| Hero display | Fraunces | 500 italic | 56px | 140-180px |
| Hero sans | Inter | 300 | 48px | 120-160px |
| H1 | Inter | 700 | 36px | 72px |
| H2 | Fraunces | 400 italic | 40px | 88px |
| H2 sans | Inter | 700 | 32px | 56px |
| H3 | Inter | 600 | 22px | 32px |
| Body L | Inter | 400 | 18px | 20px |
| Body | Inter | 400 | 16px | 18px |
| Body S | Inter | 400 | 14px | 15px |
| Label mono | JetBrains Mono | 500 | 11px | 12px |

### Tracking / Line-height
- Letter-spacing display: -0.04em (sans) / -0.02em (serif)
- Letter-spacing headings: -0.03em
- Letter-spacing labels: 0.16em uppercase
- Line-height display: 0.88
- Line-height headings: 1.05
- Line-height body: 1.6

### Editorial mix (clave del branding)
- **Fraunces italic** en palabras emocionales → "experiencias", "portales", "inmersión"
- **Inter extrabold** en palabras factuales → "construimos", "diseñamos", "lanzamos"
- Este contraste serif/sans es el corazón visual del branding

---

## Layout

### Estructura de página

```
1. LOADER         — Texto "aclio" + barra de progreso minimal
2. NAVBAR         — Fixed, hide-on-scroll-down, CTA "Empezar proyecto"
3. HERO           — Full viewport, serif+sans mix, scroll indicator
4. TRUST STRIP    — Marquee horizontal con nombres de clientes
5. ABOUT          — "Somos Aclio" — manifiesto + 3 pilares
6. SERVICES       — "Qué construimos" — 3 tipos de experiencias
7. PROCESS        — 4 fases con numeración mono + duración
8. PORTFOLIO      — 4 case studies con visual + problema/solución/resultado
9. TESTIMONIALS   — 3 testimonios con cita, nombre, empresa
10. FAQ           — 6 preguntas típicas (accordion accesible)
11. CONTACT       — Form real + WhatsApp + email + garantías
12. FOOTER        — Rich footer: logo, columnas, legal, año
```

### Spacing
- Section padding desktop: `py-32 md:py-40 lg:py-48`
- Section padding tight: `py-20 md:py-28`
- Container: `max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16`
- Card gap: `gap-6 md:gap-8`
- Grid internal: `gap-8 md:gap-12`

### Breakpoints
- Mobile: 375px
- Tablet: 768px
- Desktop: 1024px
- Wide: 1440px

---

## Animation Strategy

### Level: Cinematic (GSAP + ScrollTrigger)

### Hero
- Loader fade out → Hero reveal
- Display text: línea por línea, clipPath reveal
- Fraunces italic palabras en azul accent con glow sutil
- Scroll indicator aparece último
- Subtle parallax en el dot grid de fondo

### Scroll Reveals
- ScrollTrigger.batch para optimización
- Default: y: 60 -> 0, opacity: 0 -> 1, duration: 0.9s, stagger: 0.12
- Ease: power3.out
- Start: "top 85%"

### Trust strip marquee
- CSS animation infinito, -50% translateX
- Pausa en hover
- Respeta prefers-reduced-motion (estático)

### Portfolio cards
- Reveal individual con y + fade
- Hover: imagen scale(1.04), border → accent, overlay oscurece

### FAQ accordion
- Max-height transition 400ms
- Chevron rotate 180deg
- Smooth expand/collapse

### Form
- Focus ring accent animado
- Submit: button scale + loading state
- Success: slide-in con check icon
- Shake on error

### Reduced Motion
- `prefers-reduced-motion: reduce` → disable GSAP timelines
- Mostrar estado final inmediato
- Sin transitions de transform
- Marquee se detiene

---

## Components

### Loader
- Full-screen `bg-bg` z-[100]
- Texto "aclio" grande con serif italic
- Barra de progreso 1px accent
- Slide up al completar

### Navbar
- Hide on scroll down, show on scroll up
- Transparent → `bg-[#050507]/80 backdrop-blur-xl` scrolled
- Logo "aclio" left, links center, CTA pill right
- Border-bottom sutil cuando scrolled

### Hero
- Full viewport min-h-screen
- Mix serif italic + sans extrabold: "Construimos *experiencias* digitales *inmersivas*"
- Subtitle con propuesta de valor
- Scroll indicator abajo-derecha
- Dot grid background

### Trust Strip
- Altura 80px, bordes top/bottom sutiles
- Marquee horizontal con separadores
- Label mono arriba: "CONFÍAN EN NOSOTROS"
- Pausa en hover, reduced-motion-friendly

### About (Somos Aclio)
- Grid 2 col: izquierda label + headline serif, derecha párrafo manifiesto
- Abajo: 3 pilares (Inmersión, Craft, Performance) con icon + texto

### Services
- Stack vertical de 3 bloques grandes
- Cada bloque: número mono + título H2 + descripción + bullets de entregables
- Separadores horizontales 1px
- Hover sutil en bloque completo

### Process
- 4 steps horizontales (grid desktop, stack mobile)
- Cada step: número grande mono + título + descripción + duración
- Línea de conexión entre steps
- Reveal escalonado con stagger

### Portfolio Case Studies
- 4 cards verticales alternando layout
- Cada card: visual grande + metadata + título + descripción + resultado
- Stack tags, year, link
- Hover: visual scale, border accent

### Testimonials
- Grid 3 col desktop, stack mobile
- Cada card: quote icon + cita + separador + nombre + rol/empresa
- Background surface, border subtle
- Stagger reveal

### FAQ
- Accordion vertical, full-width
- Click para expandir/colapsar
- Chevron rotate
- Keyboard accesible (Enter/Space)
- Max-w narrow (max-w-3xl)

### Contact
- Grid 5 cols: form 3 cols + info sidebar 2 cols
- Form: nombre, email, teléfono, proyecto, mensaje, submit
- Sidebar: email directo, WhatsApp, respuesta 24h, garantías
- Success state con slide in
- Error state con shake

### Footer
- 4 columnas: Logo+manifiesto, Servicios, Estudio, Contacto
- Separador 1px
- Bottom row: copyright, hecho con craft, year

---

## Accessibility

- WCAG AA mínimo (4.5:1 contrast)
- Focus rings: 2px solid accent, offset 2px
- Semantic HTML: header, nav, main, section, article, footer
- `prefers-reduced-motion` siempre respetado
- Keyboard navegable (tab order lógico)
- ARIA labels en icon buttons
- Alt text descriptivo en todas las imágenes
- Form: labels asociados, required, aria-invalid en errores
- Heading hierarchy correcta (h1 único, h2s por sección)
- Skip link opcional

---

## SEO

- Meta title: "Aclio — Estudio de experiencias digitales inmersivas"
- Meta description: "Diseñamos y construimos portales inmersivos con animación, 3D e interacción cinematográfica. Barcelona."
- Open Graph tags completos
- Canonical URL
- lang="es"
- Structured data (Organization)
