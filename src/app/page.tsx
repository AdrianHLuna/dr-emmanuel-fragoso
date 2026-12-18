import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import { formatCredentials } from "@/lib/credentials";
import StructuredData from "@/components/StructuredData";
import SutureMotif from "@/components/SutureMotif";
import DoctorPhoto from "@/components/DoctorPhoto";
import PracticeAreaGroups from "@/components/PracticeAreaGroups";
import ServiceShowcase from "@/components/ServiceShowcase";
import SymptomAlternatingList from "@/components/SymptomAlternatingList";
import { Phone, Banknote, CreditCard, Landmark } from "lucide-react";

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const serviceById = new Map(services.map((s) => [s.id, s]));
const symptomById = new Map(symptoms.map((s) => [s.id, s]));

const diseaseGroups = [
  { title: "Urgencias Quirúrgicas", note: "Cuadros que requieren valoración y, con frecuencia, cirugía en los días siguientes al diagnóstico.", tone: "primary" as const, ids: ["d-apendicitis", "d-hernias"] },
  { title: "Enfermedad Digestiva Crónica", note: "Padecimientos de larga evolución del tubo digestivo y la vía biliar.", tone: "secondary" as const, ids: ["d-reflujo", "d-ulceras-pepticas", "d-litiasis-vesicular"] },
  { title: "Salud Renal", note: "Alta especialidad del Dr. Fragoso: desde el seguimiento hasta el trasplante renal.", tone: "accent" as const, ids: ["d-enfermedad-renal-cronica"] },
].map((g) => ({ title: g.title, note: g.note, tone: g.tone, diseases: g.ids.map((id) => diseaseById.get(id)!).filter(Boolean) }));

const homeServiceIds = ["sv-trasplante-renal", "sv-colecistectomia", "sv-apendicectomia", "sv-reparacion-hernias", "sv-endoscopia-alta", "sv-cateter-dialisis"];
const homeServices = homeServiceIds.map((id) => serviceById.get(id)!).filter(Boolean);

// Orden y nivel por urgencia clínica real (criterio de cirugía general), no
// alternancia decorativa por índice.
const homeSymptomRows = [
  { id: "s-dolor-abdominal", tier: "urgente" as const },
  { id: "s-ictericia", tier: "urgente" as const },
  { id: "s-bulto-palpable", tier: "pronto" as const },
  { id: "s-perdida-peso-involuntaria", tier: "pronto" as const },
  { id: "s-herida-no-cicatriza", tier: "seguimiento" as const },
]
  .map((r) => ({ symptom: symptomById.get(r.id)!, tier: r.tier }))
  .filter((r) => Boolean(r.symptom));

const paymentIcons: Record<string, typeof Banknote> = {
  Efectivo: Banknote,
  Transferencia: Landmark,
  "Tarjeta de crédito": CreditCard,
  "Tarjeta de débito": CreditCard,
  "Pagos móviles NFC": CreditCard,
};

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola, Dr. Fragoso. Me gustaría agendar una consulta."
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero — corregido: fondo papel cálido (ya no banda oscura repetida
          con el CTA final), línea de sutura en tono ámbar sobre papel. Las
          3 cifras reales (dadas en el intake, no fabricadas) viven en una
          "ficha" tipo expediente clínico al borde, no en una banda aparte
          debajo. Altura exacta a 100vh vía --header-h (AGENTS.md §5). */}
      <section className="relative flex min-h-[calc(100dvh-var(--header-h,104px))] flex-col overflow-hidden bg-background text-foreground">
        <div className="relative z-10 mx-auto grid flex-1 max-w-6xl items-stretch gap-10 px-4 py-20 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
              Alta especialidad en trasplante renal
            </span>
            <h1 className="font-heading mt-6 max-w-2xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              Dr. Pedro Emmanuel Fragoso Barrios
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/75">
              Cirugía general y trasplante renal en {doctor.city}, {doctor.state}. Más de 10 años de experiencia,
              diagnóstico claro y técnica quirúrgica precisa.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                Agendar por WhatsApp
              </a>
              <a
                href={`tel:${doctor.phone}`}
                className="flex items-center gap-2 rounded-full border border-ink/30 px-7 py-4 font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          {/* Foto del doctor — marco más grande, menos alargado (aspect
              4/3 en vez de 5/6), sin el adorno de sutura al lado (feedback
              2026-12-08: se quitó esa instancia). La ficha de cifras sigue
              flotando sobre el borde inferior de la foto. */}
          <div className="hidden min-h-[360px] items-center lg:flex">
            <div className="relative aspect-[4/3] w-full">
              <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} imageClassName="object-top" loading="eager" />
              <div className="absolute -bottom-8 left-6 right-6 border-2 border-ink bg-background p-5 shadow-[0_8px_0_0_var(--color-ink)]">
                <div className="absolute -top-3 left-5 bg-background px-2 text-xs font-semibold text-muted-foreground">
                  Expediente profesional
                </div>
                <div className="mb-3 w-full max-w-[160px]">
                  <SutureMotif tone="dark" />
                </div>
                <dl className="grid grid-cols-3 gap-2">
                  {doctor.stats?.map((stat, i) => (
                    <div key={i} className="text-center">
                      <dd className="font-heading text-xl font-bold text-primary">{stat.value}</dd>
                      <dt className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Foto grande del doctor — siempre reservada, también aquí (feedback 2026-12-08). */}
          <div className="relative aspect-[5/6] lg:sticky lg:top-28 lg:self-start">
            <DoctorPhoto src={doctor.aboutPhoto ?? doctor.photo} alt={`${doctor.title} ${doctor.name} en consulta`} imageClassName="object-[30%_center]" />
          </div>

          <div>
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
              Sobre el doctor
            </span>
            <h2 id="about-heading" className="font-heading mt-4 text-2xl font-bold text-foreground md:text-3xl">
              Dr. Pedro Emmanuel Fragoso Barrios
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{doctor.bio}</p>
            <blockquote className="mt-6 border-l-2 border-primary pl-5 italic text-foreground/80">
              {doctor.philosophy}
            </blockquote>
            <p className="mt-6 text-xs text-muted-foreground">{formatCredentials(doctor)}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {doctor.certifications.map((cert, i) => (
                <div key={i} className="border-2 border-ink bg-surface p-5">
                  <p className="font-semibold text-foreground">{cert.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.institution}</p>
                </div>
              ))}
              {doctor.education.map((ed, i) => (
                <div key={i} className="border-2 border-ink bg-surface p-5">
                  <p className="font-semibold text-foreground">{ed.degree}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{ed.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="diseases-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Enfermedades que Atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-10">
            <PracticeAreaGroups groups={diseaseGroups} />
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Servicios y Cirugías
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8">
            <ServiceShowcase services={homeServices} defaultId="sv-trasplante-renal" />
          </div>
        </div>
      </section>

      {/* Eco de baja presencia del motivo "Línea de Sutura" entre secciones
          — el usuario pidió verlo repetido a través de la página, no solo
          en Hero/CTA (feedback 2026-12-08). */}
      <div className="mx-auto h-10 w-full max-w-xs opacity-20" aria-hidden="true">
        <SutureMotif tone="dark" />
      </div>

      <section aria-labelledby="symptoms-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 id="symptoms-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Síntomas que Evaluamos
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Si notas alguno de estos cambios, una valoración a tiempo hace la diferencia.
            </p>
          </div>
          <div className="mt-10">
            <SymptomAlternatingList rows={homeSymptomRows} />
          </div>
        </div>
      </section>

      <section aria-labelledby="price-heading" className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="price-heading" className="font-heading text-center text-2xl font-bold text-foreground md:text-3xl">
            Costo de Consulta
          </h2>
          <div className="mt-10 border-2 border-ink bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-muted-foreground">Consulta</p>
            <p className="font-heading mt-2 text-4xl font-bold text-primary">${doctor.consultationPrice.toLocaleString("es-MX")} MXN</p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {doctor.paymentMethods.map((method) => {
              const Icon = paymentIcons[method] ?? Banknote;
              return (
                <span key={method} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {method}
                </span>
              );
            })}
          </div>

          {/* Dato real específico de seguros — no la palabra vacía "Seguros",
              destacado en bloque propio (AGENTS.md, hallazgo reciente). */}
          {doctor.insurances && doctor.insurances.length > 0 && (
            <div className="mt-8 border-2 border-accent/40 bg-accent/5 p-6 text-center sm:p-8">
              <p className="text-sm font-semibold text-accent">Seguros médicos</p>
              <p className="mt-2 text-foreground">
                {doctor.insurances.join(" · ")}
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto h-10 w-full max-w-xs opacity-20" aria-hidden="true">
        <SutureMotif tone="dark" />
      </div>

      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-ink px-4 py-24 text-center text-ink-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 w-[500px] max-w-[80vw] -translate-x-1/2 opacity-[0.15]">
          <SutureMotif tone="light" />
        </div>
        <div className="relative mx-auto max-w-2xl">
          <h2 id="cta-heading" className="font-heading text-2xl font-bold md:text-3xl">
            Da el siguiente paso en tu salud
          </h2>
          <p className="mt-3 text-ink-foreground/80">
            {doctor.title} {doctor.name} te atiende en {doctor.city}, {doctor.state}, con diagnóstico claro y técnica
            quirúrgica de precisión.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${doctor.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-8 py-4 font-semibold text-ink-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
