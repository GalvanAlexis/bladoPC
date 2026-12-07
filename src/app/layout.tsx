import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { allStructuredData } from "@/lib/structured-data";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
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
    default: "BladoPC | Ciencia de Datos, IA y Decisiones para PyMEs",
  },
  description:
    "BladoPC - Alexis Galván. Ciencia de Datos, análisis de datos, tableros de decisión y automatizaciones con IA para negocios pequeños y medianos de Chascomús y toda Argentina.",
  keywords: [
    "ciencia de datos Argentina",
    "análisis de datos PyMEs",
    "tableros de control negocios",
    "automatizaciones IA Argentina",
    "consultoría de datos Chascomús",
    "toma de decisiones basada en datos",
    "inteligencia artificial para negocios",
    "Next.js",
    "Python",
    "TypeScript",
    "desarrollo software a medida",
  ],
  authors: [{ name: "Alexis Galván", url: "https://github.com/GalvanAlexis" }],
  creator: "Alexis Galván",
  publisher: "Alexis Galván",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "BladoPC",
    title: "BladoPC | Ciencia de Datos, IA y Decisiones para PyMEs",
    description:
      "Análisis de datos, tableros claros y automatizaciones con IA para PyMEs de Chascomús y toda Argentina.",
    url: "https://bladopc.vercel.app",
    images: [
      {
        url: "https://bladopc.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "BladoPC — Ciencia de Datos e IA para PyMEs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BladoPC | Ciencia de Datos, IA y Decisiones para PyMEs",
    description:
      "BladoPC - Alexis Galván. Ciencia de Datos, tableros de decisión y automatizaciones con IA para PyMEs en Argentina.",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('blado-theme');if(t==='dark'){document.documentElement.classList.add('blado-dark')}else{document.documentElement.classList.add('blado-light')}}catch(e){}})()`
        }} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
