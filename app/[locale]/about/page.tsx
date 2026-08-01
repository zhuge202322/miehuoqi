import { notFound } from "next/navigation";
import { LocalizedAboutPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";

type LocalizedAboutProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedAboutProps) {
  const { locale: value } = await params;
  const { company } = await getPublicContent();

  if (!isLocale(value)) {
    return {
      title: `About | ${company.siteName}`
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.about.title} | ${company.siteName}`,
    description: dictionary.about.description
  };
}

export default async function LocalizedAboutRoute({ params }: LocalizedAboutProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  return <LocalizedAboutPage locale={value} />;
}
