import { notFound } from "next/navigation";
import { LocalizedProductsPage } from "@/components/localized-pages";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

type LocalizedProductsProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedProductsProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    return {
      title: "Products | Tezhi Fire Safety"
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.productsPage.title} | Tezhi Fire Safety`,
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
