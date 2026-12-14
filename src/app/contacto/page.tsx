import type { Metadata } from "next";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en ${doctor.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`;

  return (
    <main>
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <MapFacade address={doctor.address} whatsapp={doctor.whatsapp} />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="font-heading text-2xl font-bold text-foreground md:text-3xl">Agenda tu Consulta</h1>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-heading mt-4 font-semibold text-foreground">Dirección</h2>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.address}, {doctor.city}, {doctor.state}</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-heading mt-4 font-semibold text-foreground">Horario</h2>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.schedule}</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-heading mt-4 font-semibold text-foreground">Contacto Directo</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tel: {doctor.phone}
              {doctor.email && (
                <>
                  <br />
                  {doctor.email}
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] bg-ink p-8 text-center text-ink-foreground sm:p-12">
          <h2 className="font-heading text-xl font-bold md:text-2xl">¿Lista tu valoración?</h2>
          <p className="mt-2 text-ink-foreground/80">
            Escríbenos por WhatsApp o llama directamente al consultorio — {doctor.title} {doctor.name} te confirma el
            horario disponible.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${doctor.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-3.5 text-sm font-semibold text-ink-foreground"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
