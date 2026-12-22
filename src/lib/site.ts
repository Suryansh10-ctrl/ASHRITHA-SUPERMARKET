import type { Metadata } from "next";

export const SITE_NAME = "Ashritha Supermarket";
export const GROUP_NAME = "Ashritha Group";

export function getSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, "");
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetaOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = siteUrl ? `${siteUrl}${normalizedPath}` : undefined;
  const ogImagePath = "/images/hero-produce-1280w.webp";

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      images: [
        {
          url: canonicalUrl ? `${siteUrl}${ogImagePath}` : ogImagePath,
          width: 1280,
          height: 853,
          alt: "Illustrative photograph of fresh everyday vegetables and produce.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
