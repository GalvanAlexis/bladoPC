import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { allStructuredData } from "@/lib/structured-data";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  preload: true,
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bladopc.vercel.app"),
  icons: {
    icon: '/icono.png',
    shortcut: '/icono.png',
    apple: '/icono.png',
  },
  title: {
    template: "%s | BladoPC",
    default: "BladoPC | Problemas reales de tu PyME, resueltos con datos e IA",
  },
  description:
    "Blado, Técnico Superior en Ciencia de Datos e IA. Ordenamos los datos de tu PyME, armamos tableros claros, automatizamos tareas y aplicamos IA con criterio en Chascomús, Argentina y Sudamérica hispana.",
  keywords: [
    "Técnico Superior en Ciencia de Datos e IA",
    "ciencia de datos PyMEs Argentina",
    "diagnóstico de datos negocio",
    "tableros de rentabilidad y ventas",
    "proyección de demanda y stock",
    "automatización de tareas PyMEs",
    "inteligencia artificial aplicada a PyMEs",
    "consultoría de datos Chascomús",
    "ciencia de datos Sudamérica hispana",
    "sistemas web a medida",
  ],
  authors: [{ name: "Blado", url: "https://github.com/GalvanAlexis" }],
  creator: "Blado",
  publisher: "Blado",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "BladoPC",
    title: "BladoPC | Problemas reales de tu PyME, resueltos con datos e IA",
    description:
      "Técnico Superior en Ciencia de Datos e IA. Ordenamos tus datos, armamos tableros simples y automatizamos tareas repetitivas para PyMEs de Chascomús, Argentina y Sudamérica hispana.",
    url: "https://bladopc.vercel.app",
    images: [
      {
        url: "https://bladopc.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "BladoPC — Problemas reales de tu PyME, resueltos con datos e IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BladoPC | Problemas reales de tu PyME, resueltos con datos e IA",
    description:
      "Blado, Técnico Superior en Ciencia de Datos e IA. Soluciones con evidencia para PyMEs y emprendedores en Argentina y Sudamérica hispana.",
    images: ["https://bladopc.vercel.app/og-image.png"],
  },
  verification: {
    google: "6UycwHiS0Yp4VO8Kb9kwS1mrVSo5p-H6JxVT1D0Qbgs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = allStructuredData();

  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('blado-theme');if(t==='dark'){document.documentElement.classList.add('blado-dark')}else{document.documentElement.classList.add('blado-light')}}catch(e){}})()`
        }} />
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{if(!('IntersectionObserver' in window))return;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.classList.add('reveal-enabled')}catch(e){}})()`
        }} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
