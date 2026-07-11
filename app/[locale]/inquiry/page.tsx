import { notFound } from "next/navigation";
import { LocalizedInquiryPage } from "@/components/localized-pages";
import { getDictionary, getLocalizedProduct, isLocale, locales } from "@/lib/i18n";

type LocalizedInquiryProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ product?: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedInquiryProps) {
  const { locale: value } = await params;

  if (!isLocale(value)) {
    return {
      title: "Inquiry | Tezhi Fire Safety"
    };
  }

  const dictionary = getDictionary(value);

  return {
    title: `${dictionary.inquiry.title} | Tezhi Fire Safety`,
    description: dictionary.inquiry.description
  };
}

export default async function LocalizedInquiryRoute({
  params,
  searchParams
}: LocalizedInquiryProps) {
  const { locale: value } = await params;
  const query = await searchParams;

  if (!isLocale(value)) {
    notFound();
  }

  const selectedProduct = query?.product ? getLocalizedProduct(query.product, value) : undefined;

  return <LocalizedInquiryPage locale={value} selectedProduct={selectedProduct} />;
}
