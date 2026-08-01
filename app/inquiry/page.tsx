import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { findSectionImage, getPublicContent } from "@/lib/cms-store";
import styles from "../subpages.module.css";

type InquiryPageProps = {
  searchParams?: Promise<{ product?: string }>;
};

export async function generateMetadata() {
  const { company } = await getPublicContent();
  return {
    title: `Inquiry | ${company.siteName}`,
    description: "Send an extinguisher procurement inquiry for dry powder, CO2, water-based and wheeled fire extinguisher products."
  };
}

export default async function InquiryPage({ searchParams }: InquiryPageProps) {
  const query = await searchParams;
  const { company, products, sectionImages } = await getPublicContent();
  const mapImage = findSectionImage(sectionImages, "inquiry", "map");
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
                <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                  <Phone aria-hidden="true" size={19} />
                  {company.phone}
                </a>
                {company.email ? <a href={`mailto:${company.email}`}><Mail aria-hidden="true" size={19} />{company.email}</a> : null}
                {company.whatsapp ? <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}><MessageCircle aria-hidden="true" size={19} />{company.whatsapp}</a> : null}
                <p>
                  <MapPin aria-hidden="true" size={19} />
                  {company.address}
                </p>
              </div>
              {mapImage ? <div className={styles.map}>
                <Image
                  alt={mapImage.alt || company.legalName}
                  fill
                  sizes="(max-width: 900px) 90vw, 420px"
                  src={mapImage.image}
                />
              </div> : null}
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
