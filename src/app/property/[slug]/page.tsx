import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPropertyBySlug, properties } from "@/data/properties";
import { PropertyDetailView } from "@/components/PropertyDetailView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: "Property Not Found" };
  }
  return {
    title: `${property.title} | ${property.location}`,
    description: property.shortDescription,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    notFound();
  }

  const related = properties.filter((p) => p.slug !== property.slug);
  return <PropertyDetailView property={property} relatedProperties={related} />;
}
