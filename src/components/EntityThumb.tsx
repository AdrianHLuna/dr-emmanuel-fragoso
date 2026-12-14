"use client";

import Image from "next/image";
import { useState } from "react";
import { Stethoscope } from "lucide-react";

interface EntityThumbProps {
  src?: string;
  alt: string;
  className?: string;
}

/** Miniatura cuadrada con fallback clínico — para listas/filas, no cabeceras de tarjeta. */
export default function EntityThumb({ src, alt, className = "" }: EntityThumbProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 to-accent/15 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="h-6 w-6 text-primary/50" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      <Image src={src as string} alt={alt} fill className="object-cover" sizes="64px" onError={() => setFailed(true)} />
    </div>
  );
}
