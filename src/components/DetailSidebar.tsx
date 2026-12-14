import Link from "next/link";
import { MapPin, Clock, MessageCircle, Phone } from "lucide-react";
import { doctor } from "@/data";
import EntityThumb from "./EntityThumb";

interface RelatedItem {
  id: string;
  name: string;
  image?: string;
  href: string;
}

interface DetailSidebarProps {
  related?: RelatedItem[];
}

/** Sidebar real de las vistas de detalle: contacto + dirección/horario + Relacionados como tarjetas con imagen. */
export default function DetailSidebar({ related = [] }: DetailSidebarProps) {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`;

  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="rounded-[1.75rem] border border-primary/25 bg-ink p-6 text-center text-ink-foreground">
        <p className="font-heading text-lg font-semibold">{doctor.title} {doctor.name}</p>
        <p className="text-sm text-ink-foreground/75">{doctor.specialistTitle} · {doctor.subspecialty}</p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Agendar por WhatsApp
        </a>
        <a
          href={`tel:${doctor.phone}`}
          className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink-foreground/25 px-5 py-3 text-sm font-semibold text-ink-foreground"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar al consultorio
        </a>
      </div>

      <div className="rounded-[1.75rem] border border-border bg-surface p-6">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{doctor.address}, {doctor.city}, {doctor.state}</p>
        </div>
        <div className="mt-3 flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{doctor.schedule}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="rounded-[1.75rem] border border-border bg-surface p-6">
          <p className="text-sm font-semibold text-muted-foreground">Relacionados</p>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={item.href as "/"} className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-background">
                  <EntityThumb src={item.image} alt={item.name} className="h-12 w-12 shrink-0 rounded-lg" />
                  <span className="text-sm font-medium text-foreground group-hover:text-accent">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
