import Image from "next/image";

interface LogoProps {
  variant?: "mark" | "full";
  className?: string;
}

/**
 * Logo real del Dr. Fragoso (tijera quirúrgica + aguja/hilo de sutura,
 * ámbar y carbón). `logo-mark.png` es solo el ícono (espacios compactos);
 * `logo-full.png` incluye el nombre completo ya integrado al arte.
 */
export default function Logo({ variant = "mark", className = "" }: LogoProps) {
  const src = variant === "mark" ? "/brand/logo-mark.png" : "/brand/logo-full.png";
  const isMark = variant === "mark";
  return (
    <Image
      src={src}
      alt="Dr. Pedro Emmanuel Fragoso Barrios — Cirugía General y Trasplante Renal"
      width={isMark ? 100 : 560}
      height={isMark ? 140 : 280}
      priority
      className={`${isMark ? "h-14 w-auto sm:h-16" : "h-20 w-auto"} object-contain ${className}`}
    />
  );
}
