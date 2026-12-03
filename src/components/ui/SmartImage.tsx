"use client";

import React, { useState } from "react";

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackGradient?: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = "",
  fallbackGradient = "from-[#A7D8F5]/40 via-[#EDF6FC] to-[#F5EFE5]",
  priority = false,
  ...props
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
}
