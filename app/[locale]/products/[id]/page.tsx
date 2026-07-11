import { notFound } from "next/navigation";
import { LocalizedProductDetailPage } from "@/components/localized-pages";
import { getLocalizedProduct, isLocale, locales } from "@/lib/i18n";
import { products } from "@/lib/products";

type LocalizedProductDetailProps = {
  params: Promise<{ id: string; locale: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((product) => ({ id: product.id, locale })));
}

export async function generateMetadata({ params }: LocalizedProductDetailProps) {
  const { id, locale: value } = await params;

  if (!isLocale(value)) {
    return {
      title: "Product Not Found | Tezhi Fire Safety"
    };
  }

  const product = getLocalizedProduct(id, value);

  if (!product) {
    return {
      title: "Product Not Found | Tezhi Fire Safety"
    };
  }

  return {
    title: `${product.name} | Tezhi Fire Safety`,
    description: product.summary
  };
}

export default async function LocalizedProductDetailRoute({ params }: LocalizedProductDetailProps) {
  const { id, locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  const product = getLocalizedProduct(id, value);

  if (!product) {
    notFound();
  }

  return <LocalizedProductDetailPage locale={value} product={product} />;
}
