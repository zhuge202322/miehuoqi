import { notFound } from "next/navigation";
import { LocalizedProductDetailPage } from "@/components/localized-pages";
import { getLocalizedProduct, isLocale, locales } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";

type LocalizedProductDetailProps = {
  params: Promise<{ id: string; locale: string }>;
};

export async function generateStaticParams() {
  const { products } = await getPublicContent();
  return locales.flatMap((locale) => products.map((product) => ({ id: product.id, locale })));
}

export async function generateMetadata({ params }: LocalizedProductDetailProps) {
  const { id, locale: value } = await params;
  const { company } = await getPublicContent();

  if (!isLocale(value)) {
    return {
      title: `Product Not Found | ${company.siteName}`
    };
  }

  const product = await getLocalizedProduct(id, value);

  if (!product) {
    return {
      title: `Product Not Found | ${company.siteName}`
    };
  }

  return {
    title: `${product.name} | ${company.siteName}`,
    description: product.summary
  };
}

export default async function LocalizedProductDetailRoute({ params }: LocalizedProductDetailProps) {
  const { id, locale: value } = await params;

  if (!isLocale(value)) {
    notFound();
  }

  const product = await getLocalizedProduct(id, value);

  if (!product) {
    notFound();
  }

  return <LocalizedProductDetailPage locale={value} product={product} />;
}
