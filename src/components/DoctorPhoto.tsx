"use client";

import Image from "next/image";
import { useState } from "react";
import { UserRound } from "lucide-react";

interface DoctorPhotoProps {
  src?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
}

/**
 * Espacio para la foto grande del doctor — SIEMPRE reservado en el Hero y
 * en "Sobre el doctor", exista o no una foto real todavía (feedback del
 * usuario, 2026-12-08: nunca omitir el slot solo porque el intake no trajo
 * fotos). Fallback honesto con la paleta real del sitio mientras no haya
 * foto real, nunca un ícono genérico roto.
 */
export default function DoctorPhoto({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading,
}: DoctorPhotoProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center border-2 border-ink bg-gradient-to-br from-accent/15 to-primary/15 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UserRound className="h-16 w-16 text-ink/25" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden border-2 border-ink bg-surface ${className}`}>
      <Image
        src={src as string}
        alt={alt}
        fill
        className={`object-cover ${imageClassName}`}
        sizes="(max-width: 1024px) 100vw, 40vw"
        loading={loading}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
