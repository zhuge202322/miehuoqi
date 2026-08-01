import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getPublicContent } from "@/lib/cms-store";
import styles from "../../subpages.module.css";

type ProductDetailProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const { products } = await getPublicContent();
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductDetailProps) {
  const { id } = await params;
  const { company, products } = await getPublicContent();
  const product = products.find((item) => item.id === id);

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

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { id } = await params;
  const { products } = await getPublicContent();
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const rows = [
    ["Category", product.category],
    ["Agent", product.agent],
    ["Format", product.format],
    ["Models", product.models.join(", ")],
    ["Standards", product.standards.join(" / ")],
    ["Temperature", product.temperature],
    ["Pressure", product.pressure],
    ["Charge", product.charge],
    ["Rating", product.rating]
  ];
  const recommendedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const score = (item: typeof product) =>
        (item.agent === product.agent ? 2 : 0) + (item.format === product.format ? 1 : 0);

      return score(b) - score(a);
    })
    .slice(0, 3);

  return (
    <>
      <SiteHeader currentPath={`/products/${product.id}`} />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">{product.agent}</span>
            <div>
              <h1>{product.name}</h1>
              <p>{product.summary}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.detailGrid}`}>
            <div className={styles.detailImage}>
              <Image
                alt={product.name}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 520px"
                src={product.image}
              />
            </div>

            <div className={`${styles.panel} ${styles.detailSpecPanel}`}>
              <span className="section-label">Specification record</span>
              <h2>Technical Data</h2>
              <div className={styles.models}>
                {product.models.map((model) => (
                  <span className={styles.tag} key={model}>
                    {model}
                  </span>
                ))}
              </div>
              <div className={styles.specTable}>
                <table>
                  <tbody>
                    {rows.map(([label, value]) => (
                      <tr key={label}>
                        <th>{label}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={styles.cardActions}>
                <Link href={`/inquiry?product=${product.id}`}>
                  Request Quote
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <a href={product.sourceUrl}>Source Detail</a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.resourceSectionHead}`}>
            <div>
              <span className="section-label">Recommended products</span>
              <h2>Related Fire Extinguishers</h2>
              <p>
                Matched product families for buyers comparing agent type,
                capacity format and procurement coverage.
              </p>
            </div>
            <Link className={styles.outlineButton} href="/products">
              View All Products
            </Link>
          </div>

          <div className={`container ${styles.recommendedGrid}`}>
            {recommendedProducts.map((item) => (
              <article className={styles.recommendedCard} key={item.id}>
                <Link className={styles.recommendedImage} href={`/products/${item.id}`}>
                  <Image
                    alt={item.name}
                    fill
                    sizes="(max-width: 760px) 92vw, (max-width: 1100px) 30vw, 360px"
                    src={item.image}
                  />
                </Link>
                <div className={styles.recommendedBody}>
                  <div className={styles.productMeta}>
                    <span>{item.agent}</span>
                    <span>{item.format}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <Link href={`/products/${item.id}`}>
                    View Product
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
