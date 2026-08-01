import { notFound } from "next/navigation";
import { LocalizedProductsPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";

type LocalizedProductsProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedProductsProps) {
  const { locale: value } = await params;
  const { company } = await getPublicContent();

  if (!isLocale(value)) {
    return {
      title: `Products | ${company.siteName}`
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.productsPage.title} | ${company.siteName}`,
    description: dictionary.productsPage.description
  };
}

export default async function LocalizedProductsRoute({ params }: LocalizedProductsProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  return <LocalizedProductsPage locale={value} />;
}
