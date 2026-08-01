import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getPublicContent } from "@/lib/cms-store";
import styles from "../subpages.module.css";

export async function generateMetadata() {
  const { company } = await getPublicContent();
  return {
    title: `Products | ${company.siteName}`,
    description: "Industrial fire extinguisher catalog for dry powder, CO2, water-based, suspended and wheeled extinguisher procurement."
  };
}

export default async function ProductsPage() {
  const { products } = await getPublicContent();
  return (
    <>
      <SiteHeader currentPath="/products" />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">Catalog / Export</span>
            <div>
              <h1>Industrial Fire Extinguisher Catalog</h1>
              <p>
                Browse Tezhi product families with representative model ranges,
                standards, charge volumes and source product links.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.productList}`}>
            {products.map((product) => (
              <article className={styles.productCard} key={product.id}>
                <div className={styles.productImage}>
                  <Image
                    alt={product.name}
                    fill
                    sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw"
                    src={product.image}
                  />
                </div>
                <div className={styles.productBody}>
                  <div className={styles.productMeta}>
                    <span>{product.category}</span>
                    <span>{product.agent}</span>
                  </div>
                  <h2>{product.name}</h2>
                  <p>{product.summary}</p>
                  <div className={styles.cardActions}>
                    <Link href={`/products/${product.id}`}>
                      Details
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                    <Link href={`/inquiry?product=${product.id}`}>Quote</Link>
                  </div>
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
