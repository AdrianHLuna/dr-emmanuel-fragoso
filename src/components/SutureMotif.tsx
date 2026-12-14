"use client";

import { useEffect, useRef, useState } from "react";

interface SutureMotifProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Motivo de marca "Línea de Sutura" — redibuja el elemento real del logo
 * (línea + puntos de sutura) como SVG que se dibuja con `stroke-dashoffset`
 * al entrar en viewport, en vez de un blob genérico. Reutilizado en Hero y
 * CTA final a baja opacidad.
 */
export default function SutureMotif({ className = "", tone = "light" }: SutureMotifProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const stroke = tone === "light" ? "var(--color-primary-foreground, #fff)" : "var(--color-primary)";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 400 80" className={className} fill="none" aria-hidden="true">
      <line
        x1="0"
        y1="40"
        x2="400"
        y2="40"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        style={{
          strokeDasharray: 400,
          strokeDashoffset: visible ? 0 : 400,
          opacity: visible ? 1 : 0,
          transition: "stroke-dashoffset 1400ms cubic-bezier(0.22,1,0.36,1), opacity 400ms ease-out",
        }}
      />
      {[60, 140, 220, 300].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1="22"
          x2={x - 14}
          y2="58"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "scaleY(1)" : "scaleY(0)",
            transformOrigin: `${x}px 40px`,
            transition: `opacity 300ms ease-out ${600 + i * 150}ms, transform 350ms cubic-bezier(0.34,1.56,0.64,1) ${600 + i * 150}ms`,
          }}
        />
      ))}
    </svg>
  );
}
