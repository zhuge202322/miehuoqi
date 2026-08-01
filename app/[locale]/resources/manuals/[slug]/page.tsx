import { notFound } from "next/navigation";
import { LocalizedManualPage } from "@/components/localized-pages";
import { getLocalizedManual, isLocale, locales } from "@/lib/i18n";
import { maintenanceManuals } from "@/lib/resources";

type LocalizedManualProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    maintenanceManuals.map((manual) => ({ locale, slug: manual.slug }))
  );
}

export async function generateMetadata({ params }: LocalizedManualProps) {
  const { locale: value, slug } = await params;

  if (!isLocale(value)) {
    return {
      title: "Manual Not Found | Tezhi Fire Safety"
    };
  }

  const manual = await getLocalizedManual(slug, value);

  if (!manual) {
    return {
      title: "Manual Not Found | Tezhi Fire Safety"
    };
  }

  return {
    title: `${manual.productFamily} | Tezhi Fire Safety`,
    description: manual.summary
  };
}

export default async function LocalizedManualRoute({ params }: LocalizedManualProps) {
  const { locale: value, slug } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  const manual = await getLocalizedManual(slug, value);

  if (!manual) {
    notFound();
  }

  return <LocalizedManualPage locale={value} manual={manual} />;
}
