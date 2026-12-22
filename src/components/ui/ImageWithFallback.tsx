"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface ImageWithFallbackProps extends Omit<ImageProps, "alt"> {
  alt: string;
}

export function ImageWithFallback({
  alt,
  className = "",
  onError,
  ...props
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || "Image unavailable"}
        className={`flex h-full w-full items-center justify-center bg-cream-warm p-6 text-center text-sm text-ink-muted ${className}`}
      >
        <span>Photograph currently unavailable.</span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}
