import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/i18n/server";
import { cityPage } from "@/lib/seo-content";
import { pageMeta } from "@/lib/seo";
import { cityBySlug } from "@/lib/cities";
import { CityLanding } from "@/components/CityLanding";

/** Landing page of each city of the brand: /makkah, /tanger, /dubai… (cities come from src/config/brands). */
type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = cityBySlug((await params).city);
  if (!c) return {};
  const locale = await getLocale();
  const p = cityPage(c.id, locale)!;
  return pageMeta({ path: `/${c.slug}`, locale, title: p.title, description: p.description, absoluteTitle: true });
}

export default async function Page({ params }: Props) {
  const c = cityBySlug((await params).city);
  if (!c) notFound();
  return <CityLanding city={c.id} path={`/${c.slug}`} />;
}
