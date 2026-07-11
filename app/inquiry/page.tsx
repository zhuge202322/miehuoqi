import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { company, products } from "@/lib/products";
import styles from "../subpages.module.css";

type InquiryPageProps = {
  searchParams?: Promise<{ product?: string }>;
};

export const metadata = {
  title: "Inquiry | Tezhi Fire Safety",
  description:
    "Send an extinguisher procurement inquiry for dry powder, CO2, water-based and wheeled fire extinguisher products."
};

export default async function InquiryPage({ searchParams }: InquiryPageProps) {
  const query = await searchParams;
  const selectedProduct = products.find((product) => product.id === query?.product);

  return (
    <>
      <SiteHeader currentPath="/inquiry" />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">RFQ / Technical</span>
            <div>
              <h1>Fire Equipment Inquiry</h1>
              <p>
                Share target models, quantities, packaging needs, destination
                market and certification requirements for a structured B2B quote.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.split}`}>
            <div className={styles.panel}>
              <span className="section-label">Request form</span>
              <h2>Procurement Details</h2>
              <form className={styles.form}>
                <div className={styles.formRow}>
                  <label>
                    Full Name
                    <input placeholder="Procurement manager" type="text" />
                  </label>
                  <label>
                    Company
                    <input placeholder="Organization name" type="text" />
                  </label>
                </div>
                <div className={styles.formRow}>
                  <label>
                    Email
                    <input placeholder="name@company.com" type="email" />
                  </label>
                  <label>
                    Country / Region
                    <input placeholder="Destination market" type="text" />
                  </label>
                </div>
                <div className={styles.formRow}>
                  <label>
                    Product Interest
                    <select defaultValue={selectedProduct?.name ?? ""}>
                      <option disabled value="">
                        Select product family
                      </option>
                      {products.map((product) => (
                        <option key={product.id}>{product.name}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Estimated Quantity
                    <input placeholder="Units / containers" type="text" />
                  </label>
                </div>
                <label>
                  Technical Requirement
                  <textarea
                    defaultValue={
                      selectedProduct
                        ? `Interested product: ${selectedProduct.name}\nModels: ${selectedProduct.models.join(", ")}`
                        : ""
                    }
                    placeholder="Models, certification needs, packaging, branding, destination port..."
                    rows={7}
                  />
                </label>
                <button className={styles.button} type="button">
                  Submit Requirement
                </button>
              </form>
            </div>

            <aside className={styles.panelDark}>
              <span className="section-label">Contact channel</span>
              <h2>Direct Factory Contact</h2>
              <div className={styles.contactStack}>
                <a href={company.telHref}>
                  <Phone aria-hidden="true" size={19} />
                  {company.phone}
                </a>
                <p>
                  <MapPin aria-hidden="true" size={19} />
                  {company.address}
                </p>
              </div>
              <div className={styles.map}>
                <Image
                  alt="Map location for Hebei Tezhi Fire Fighting Equipment Co., Ltd."
                  fill
                  sizes="(max-width: 900px) 90vw, 420px"
                  src={company.mapImage}
                />
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
