import { notFound } from "next/navigation";
import { LocalizedHomePage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedPageProps) {
  const { locale: value } = await params;
  const { company } = await getPublicContent();

  if (!isLocale(value)) {
    return {
      title: company.siteName
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.home.title} | ${company.siteName}`,
    description: dictionary.home.intro
  };
}

export default async function LocalizedRootPage({ params }: LocalizedPageProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  return <LocalizedHomePage locale={value} />;
}
