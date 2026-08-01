import { notFound } from "next/navigation";
import { LocalizedResourcesPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";

type LocalizedResourcesProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedResourcesProps) {
  const { locale: value } = await params;
  const { company } = await getPublicContent();

  if (!isLocale(value)) {
    return {
      title: `Resources | ${company.siteName}`
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.resources.title} | ${company.siteName}`,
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
