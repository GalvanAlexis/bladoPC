import type { Metadata } from 'next';

const BASE_URL = 'https://bladopc.vercel.app';

const OG_IMAGE = {
  url: `${BASE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'BladoPC — Problemas reales de tu PyME, resueltos con datos e IA',
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | BladoPC`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'es_AR',
      siteName: 'BladoPC',
      title: fullTitle,
      description,
      url: `${BASE_URL}${path === '/' ? '' : path}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
