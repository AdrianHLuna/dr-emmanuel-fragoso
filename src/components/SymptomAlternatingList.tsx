import Link from "next/link";
import EntityThumb from "./EntityThumb";
import type { Symptom } from "@/types/schema";

export type UrgencyTier = "urgente" | "pronto" | "seguimiento";

const tierMeta: Record<UrgencyTier, { label: string; bar: string }> = {
  urgente: { label: "Valorar de urgencia", bar: "bg-accent" },
  pronto: { label: "Agendar pronto", bar: "bg-primary" },
  seguimiento: { label: "Seguimiento programado", bar: "bg-secondary" },
};

interface SymptomRow {
  symptom: Symptom;
  tier: UrgencyTier;
}

/**
 * Síntomas del Home — corregido: ya no alternan de lado por índice con
 * reveal individual por fila (eso es exactamente el "scattered effect, fade
 * + slide en cada tarjeta" que la skill `frontend-design` marca como tell
 * genérico). En su lugar, el orden y la barra de color reflejan urgencia
 * clínica REAL (no decorativa): qué tan pronto amerita valoración cada
 * síntoma, criterio del Dr. Fragoso como cirujano general.
 */
export default function SymptomAlternatingList({ rows }: { rows: SymptomRow[] }) {
  return (
    <div className="space-y-3">
      {rows.map(({ symptom, tier }) => (
        <Link
          key={symptom.id}
          href={`/sintomas/${symptom.slug}`}
          className="group flex items-center gap-4 border-2 border-border bg-background p-3 transition-colors hover:border-accent"
        >
          <span aria-hidden="true" className={`h-16 w-1.5 shrink-0 self-stretch ${tierMeta[tier].bar}`} />
          <EntityThumb src={symptom.image} alt={symptom.name} className="h-20 w-20 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-muted-foreground">{tierMeta[tier].label}</p>
            <p className="font-heading font-semibold text-foreground group-hover:text-accent">{symptom.name}</p>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{symptom.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
