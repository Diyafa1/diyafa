import { getT } from "@/lib/i18n/server";
import { PAGES } from "@/content/pages";
import { brandify } from "@/config/brand";

export async function StaticPage({ page }: { page: keyof typeof PAGES }) {
  const { locale } = await getT();
  const p = PAGES[page][locale];
  return (
    <div className="container-page max-w-3xl py-8">
      <h1 className="mb-6 text-2xl">{brandify(p.title, locale)}</h1>
      <div className="space-y-5">
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-1 text-base">{brandify(s.h, locale)}</h2>
            <p className="text-sm leading-relaxed text-neutral-700">{brandify(s.p, locale)}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
