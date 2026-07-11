import { notFound } from "next/navigation";
import { LocalizedResourcesPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

type LocalizedResourcesProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedResourcesProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    return {
      title: "Resources | Tezhi Fire Safety"
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.resources.title} | Tezhi Fire Safety`,
    description: dictionary.resources.description
  };
}

export default async function LocalizedResourcesRoute({ params }: LocalizedResourcesProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  return <LocalizedResourcesPage locale={value} />;
}
