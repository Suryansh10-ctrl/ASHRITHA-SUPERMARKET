import type { ImageLoaderProps } from "next/image";

const AVAILABLE_WIDTHS = [480, 640, 960, 1280, 1600] as const;

export function selectImageWidth(requestedWidth: number): number {
  for (const w of AVAILABLE_WIDTHS) {
    if (w >= requestedWidth) {
      return w;
    }
  }
  return AVAILABLE_WIDTHS[AVAILABLE_WIDTHS.length - 1] ?? 1600;
}

export default function customImageLoader({ src, width }: ImageLoaderProps): string {
  // Pass through SVGs, data URLs, or external URLs unchanged.
  if (
    src.endsWith(".svg") ||
    src.startsWith("data:") ||
    src.startsWith("http://") ||
    src.startsWith("https://")
  ) {
    return src;
  }

  const targetWidth = selectImageWidth(width);
  const dotIndex = src.lastIndexOf(".");
  if (dotIndex === -1) {
    return src;
  }

  const base = src.slice(0, dotIndex);
  // Avoid double-suffixing if already pointing to a width variant.
  if (/-\d+w$/.test(base)) {
    return src;
  }

  return `${base}-${targetWidth}w.webp`;
}
