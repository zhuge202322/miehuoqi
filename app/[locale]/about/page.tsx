import { notFound } from "next/navigation";
import { LocalizedAboutPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

type LocalizedAboutProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedAboutProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    return {
      title: "About | Tezhi Fire Safety"
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.about.title} | Tezhi Fire Safety`,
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
