"use client";

import { useState } from "react";
import Link from "next/link";
import CardImageHeader from "./CardImageHeader";
import type { MedicalService } from "@/types/schema";

interface ServiceShowcaseProps {
  services: MedicalService[];
  defaultId: string;
}

/**
 * Servicios del Home: 6 curados (no el catálogo completo de 12). Un clic en
 * la lista actualiza el panel de vista previa (imagen + descripción) sin
 * navegar — solo "Ver ficha completa" dentro del panel navega a la vista
 * dedicada. Abre con Trasplante Renal, su diferenciador real, como estado
 * inicial.
 */
export default function ServiceShowcase({ services, defaultId }: ServiceShowcaseProps) {
  const [activeId, setActiveId] = useState(defaultId);
  const active = services.find((s) => s.id === activeId) ?? services[0];
  if (!active) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1.1fr]">
      <div key={active.id} className="animate-suture-in overflow-hidden border-2 border-ink bg-surface">
        <CardImageHeader src={active.image} alt={active.name} aspect="16/10" />
        <div className="p-7">
          {active.id === defaultId && (
            <p className="text-sm font-semibold text-accent">Alta especialidad del Dr. Fragoso</p>
          )}
          <h3 className="font-heading mt-2 text-xl font-semibold text-foreground">{active.name}</h3>
          <p className="mt-2 text-sm text-foreground/75">{active.description}</p>
          <Link
            href={`/servicios/${active.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Ver ficha completa
          </Link>
        </div>
      </div>

      <ul className="grid content-start gap-2.5">
        {services.map((s) => {
          const isActive = s.id === active.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-pressed={isActive}
                className={`flex w-full items-center justify-between border-2 px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                  isActive ? "border-primary bg-primary/10 text-ink" : "border-border bg-background text-foreground hover:border-primary/50"
                }`}
              >
                {s.name}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
