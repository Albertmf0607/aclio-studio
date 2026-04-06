import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aclio.es"),
  title: "Aclio — Estudio de experiencias digitales inmersivas",
  description:
    "Diseñamos y construimos portales inmersivos con animación cinematográfica, 3D e interacción. No hacemos webs — construimos experiencias. Barcelona.",
  keywords: [
    "experiencia digital",
    "desarrollo web premium",
    "animación web",
    "3D web",
    "webgl",
    "estudio barcelona",
    "next.js",
    "gsap",
    "awwwards",
  ],
  authors: [{ name: "Aclio" }],
  openGraph: {
    title: "Aclio — Estudio de experiencias digitales inmersivas",
    description:
      "No construimos webs. Construimos portales. Animación cinematográfica, 3D e interacción real.",
    type: "website",
    locale: "es_ES",
    url: "https://aclio.es",
    siteName: "Aclio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aclio — Estudio de experiencias digitales inmersivas",
    description:
      "No construimos webs. Construimos portales. Animación, 3D e interacción.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrains.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
