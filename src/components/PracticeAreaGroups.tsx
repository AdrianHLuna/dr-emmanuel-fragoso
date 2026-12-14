import Link from "next/link";
import EntityThumb from "./EntityThumb";
import type { MedicalCondition } from "@/types/schema";

interface Group {
  title: string;
  note: string;
  tone: "primary" | "secondary" | "accent";
  diseases: MedicalCondition[];
}

const toneBar: Record<Group["tone"], string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
};

/**
 * Enfermedades del Home — agrupadas por área real de práctica: Urgencias
 * Quirúrgicas, Enfermedad Digestiva Crónica y Salud Renal. Son categorías
 * paralelas, no una secuencia — por eso NO se numeran "01/02/03" (ese
 * marcador solo es válido para contenido realmente secuencial, skill
 * `frontend-design`). En su lugar, cada grupo lleva una barra de color con
 * significado real: ámbar (urgente/primario) para Urgencias Quirúrgicas,
 * pizarra quirúrgica para enfermedad crónica, marrón-arterial (el mismo
 * tono de Trasplante Renal en todo el sitio) para Salud Renal.
 */
export default function PracticeAreaGroups({ groups }: { groups: Group[] }) {
  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className={`mt-1 h-10 w-1.5 shrink-0 rounded-full ${toneBar[group.tone]}`} />
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{group.title}</h3>
              <p className="text-sm text-muted-foreground">{group.note}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.diseases.map((d) => (
              <Link
                key={d.id}
                href={`/enfermedades/${d.slug}`}
                className="group flex items-center gap-4 overflow-hidden border-2 border-ink bg-background p-3 transition-colors hover:border-primary"
              >
                <EntityThumb src={d.image} alt={d.name} className="h-16 w-16 shrink-0" />
                <span className="text-sm font-medium text-foreground group-hover:text-accent">{d.name}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
