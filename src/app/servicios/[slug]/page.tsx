import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doctor, diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import IconList from "@/components/IconList";
import FaqAccordion from "@/components/FaqAccordion";
import { CheckCircle2 } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: service.seo.title, description: service.seo.description, url: `/servicios/${service.slug}`, type: "article", locale: "es_MX" },
  };
}

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedConditions = diseases.filter((d) => service.relatedConditions?.includes(d.id));
  const related = relatedConditions.map((d) => ({ id: d.id, name: d.name, image: d.image, href: `/enfermedades/${d.slug}` }));

  return (
    <>
      <StructuredData data={generateServiceSchemas(service)} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios", href: "/servicios" }, { label: service.name }]} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[1fr_20rem]">
        <article>
          <div className="mb-6 overflow-hidden rounded-[1.75rem]">
            <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground">{service.name}</h1>

          {/* Franja de datos rápidos — composición distinta a la "dl" de
              Enfermedades, varía la disposición entre las 3 vistas. */}
          {service.technicalSpecs && (
            <div className="mt-5 flex flex-wrap gap-3">
              {Object.entries(service.technicalSpecs).map(([key, value]) => (
                <span key={key} className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground">
                  <span className="text-muted-foreground">{key}:</span> {value}
                </span>
              ))}
            </div>
          )}

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">¿En qué consiste {service.name.toLowerCase()}?</h2>
            <p className="mt-2 text-muted-foreground">{service.longDescription}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">Beneficios</h2>
            <div className="mt-3"><IconList items={service.benefits} icon={CheckCircle2} /></div>
          </section>

          {service.postOpRecommendations.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">Recomendaciones Postoperatorias</h2>
              <div className="mt-3"><IconList items={service.postOpRecommendations} icon={CheckCircle2} /></div>
            </section>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">Preguntas Frecuentes</h2>
              <div className="mt-4"><FaqAccordion items={service.faqs} /></div>
            </section>
          )}

          {service.priceRange && (
            <section className="mt-8 rounded-2xl bg-accent/5 p-5">
              <h2 className="font-heading text-xl font-semibold text-foreground">Precio</h2>
              <p className="mt-2 text-muted-foreground">{service.priceRange}</p>
            </section>
          )}

          <section className="mt-10 overflow-hidden rounded-[1.75rem] bg-ink p-8 text-center text-ink-foreground">
            <p className="font-heading text-lg font-semibold">
              Para darte el mejor tratamiento posible, {doctor.title} {doctor.name} requiere una valoración previa.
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

      <FloatingButtons context={service.name.toLowerCase()} />
    </>
  );
}
