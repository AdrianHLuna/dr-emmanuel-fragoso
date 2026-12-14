import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doctor, diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import IconList from "@/components/IconList";
import FaqAccordion from "@/components/FaqAccordion";
import { HelpCircle } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: { title: symptom.seo.title, description: symptom.seo.description, url: `/sintomas/${symptom.slug}`, type: "article", locale: "es_MX" },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));
  const related = relatedConditions.map((d) => ({ id: d.id, name: d.name, image: d.image, href: `/enfermedades/${d.slug}` }));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas", href: "/sintomas" }, { label: symptom.name }]} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[1fr_20rem]">
        <article>
          <div className="mb-6 overflow-hidden rounded-[1.75rem]">
            <CardImageHeader src={symptom.image} alt={symptom.name} aspect="16/10" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground">{symptom.name}</h1>
          <p className="mt-4 text-muted-foreground">{symptom.description}</p>

          <AlarmSignsSection signs={symptom.alarmSigns} />

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Causas Posibles</h2>
            <div className="mt-3"><IconList items={symptom.causes} icon={HelpCircle} /></div>
          </section>

          {/* "¿Por qué consultar?" como cita destacada — composición distinta
              a los otros 2 tipos de vista de detalle. */}
          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">¿Por qué consultar?</h2>
            <blockquote className="mt-3 border-l-2 border-primary bg-surface p-5 italic text-foreground/85">
              {symptom.whyConsult}
            </blockquote>
          </section>

          {symptom.faqs && symptom.faqs.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">Preguntas Frecuentes</h2>
              <div className="mt-4"><FaqAccordion items={symptom.faqs} /></div>
            </section>
          )}

          <section className="mt-10 overflow-hidden rounded-[1.75rem] bg-ink p-8 text-center text-ink-foreground">
            <p className="font-heading text-lg font-semibold">
              {doctor.title} {doctor.name} atiende {symptom.name.toLowerCase()} en consulta programada (no urgente).
            </p>
            <a
              href={`https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Agendar por WhatsApp
            </a>
          </section>
        </article>

        <DetailSidebar related={related} />
      </div>

      <FloatingButtons context={symptom.name.toLowerCase()} />
    </>
  );
}
