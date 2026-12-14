import type { LucideIcon } from "lucide-react";

interface IconListProps {
  items: string[];
  icon: LucideIcon;
  tone?: "default" | "warning";
}

/** Lista con icono por ítem en tarjeta propia — reemplaza `<ul><li>` sin estilo. */
export default function IconList({ items, icon: Icon, tone = "default" }: IconListProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {items.map((item, i) => (
        <div
          key={i}
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
            tone === "warning" ? "border-accent/30 bg-accent/5 text-foreground" : "border-border bg-surface text-foreground"
          }`}
        >
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "warning" ? "text-accent" : "text-primary"}`} aria-hidden="true" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
