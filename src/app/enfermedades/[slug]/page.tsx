import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateDiseaseSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import IconList from "@/components/IconList";
import FaqAccordion from "@/components/FaqAccordion";
import { Activity, AlertTriangle, Heart, ShieldAlert, Stethoscope } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return diseases.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/enfermedades/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) return {};

  return {
    title: disease.seo.title,
    description: disease.seo.description,
    keywords: disease.seo.keywords,
    alternates: { canonical: `/enfermedades/${disease.slug}` },
    openGraph: { title: disease.seo.title, description: disease.seo.description, url: `/enfermedades/${disease.slug}`, type: "article", locale: "es_MX" },
  };
}

export default async function DiseasePage(props: PageProps<"/enfermedades/[slug]">) {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) notFound();

  const relatedServices = services.filter((s) => disease.relatedServices?.includes(s.id));
  const relatedSymptoms = symptoms.filter((s) => disease.relatedSymptoms?.includes(s.id));
  const related = [
    ...relatedServices.map((s) => ({ id: s.id, name: s.name, image: s.image, href: `/servicios/${s.slug}` })),
    ...relatedSymptoms.map((s) => ({ id: s.id, name: s.name, image: s.image, href: `/sintomas/${s.slug}` })),
  ];

  return (
    <>
      <StructuredData data={generateDiseaseSchemas(disease)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades", href: "/enfermedades" }, { label: disease.name }]} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[1fr_20rem]">
        <article>
          <div className="mb-6 overflow-hidden rounded-[1.75rem]">
            <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground">{disease.name}</h1>

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">¿Qué es {disease.name.toLowerCase()}?</h2>
            <p className="mt-2 text-muted-foreground">{disease.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-heading flex items-center gap-2 text-xl font-semibold text-foreground">
              <Stethoscope className="h-5 w-5 text-primary" aria-hidden="true" /> Síntomas
            </h2>
            <div className="mt-3"><IconList items={disease.symptoms} icon={Activity} /></div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Causas</h2>
            <div className="mt-3"><IconList items={disease.causes} icon={Heart} /></div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Factores de Riesgo</h2>
            <div className="mt-3"><IconList items={disease.riskFactors} icon={ShieldAlert} /></div>
          </section>

          {disease.mexicoStats && (
            <section className="mt-8 rounded-2xl bg-accent/5 p-5">
              <h2 className="font-heading text-xl font-semibold text-foreground">Estadísticas en México</h2>
              <p className="mt-2 text-muted-foreground">{disease.mexicoStats}</p>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-heading flex items-center gap-2 text-xl font-semibold text-foreground">
              <AlertTriangle className="h-5 w-5 text-accent" aria-hidden="true" /> Complicaciones
            </h2>
            <div className="mt-3"><IconList items={disease.complications} icon={AlertTriangle} tone="warning" /></div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Tratamientos</h2>
            <div className="mt-3"><IconList items={disease.treatments} icon={Stethoscope} /></div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Preguntas Frecuentes</h2>
            <div className="mt-4"><FaqAccordion items={disease.faqs} /></div>
          </section>

          <section className="mt-10 overflow-hidden rounded-[1.75rem] bg-ink p-8 text-center text-ink-foreground">
            <p className="font-heading text-lg font-semibold">
              {doctor.title} {doctor.name} atiende {disease.name.toLowerCase()} en {doctor.city}.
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

      <FloatingButtons context={disease.name.toLowerCase()} />
    </>
  );
}
