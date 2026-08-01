import Image from "next/image";
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  ClipboardCheck,
  ClipboardList,
  Factory,
  FileBadge,
  FileText,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Wrench
} from "lucide-react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { findSectionImage, getPublicContent } from "@/lib/cms-store";
import type { CompanySettings, ProductCategory, PublicProduct, SectionImage } from "@/lib/cms-types";
import { resourceOverview } from "@/lib/resources";
import styles from "./page.module.css";

const capabilityItems = [
  {
    icon: Factory,
    title: "Integrated Manufacturing",
    text: "R&D, production, sales and technical service organized for extinguisher and fire protection supply."
  },
  {
    icon: ClipboardCheck,
    title: "Inspection-Driven Quality",
    text: "Products are positioned around national review, supervision inspection and quality management discipline."
  },
  {
    icon: Globe2,
    title: "Export Procurement Support",
    text: "Structured catalog, specification summaries and inquiry routing for overseas distributors and project buyers."
  }
];

const qualityRows = [
  ["Portable dry powder", "GB4351-2023", "MF/ABCE1-8", "-20C to 60C"],
  ["Wheeled dry powder", "GB8109-2023", "MFT/ABCE20-50", "-20C to 60C"],
  ["CO2 extinguishers", "Pressure vessel control", "MT / MTT series", "-10C to 55C"],
  ["Water-based series", "Factory inspection", "MSZ / MST series", "0C to 55C"]
];

function Hero({ company, images, productCount }: { company: CompanySettings; images: SectionImage[]; productCount: number }) {
  const background = findSectionImage(images, "home", "hero-background");
  const factoryImage = findSectionImage(images, "home", "hero-factory");
  const metrics = [
    [String(productCount), "Product families"],
    ["GB", "Standards referenced"],
    ["B2B", "Distributor ready"],
    ["24H", "Quote workflow"]
  ];
  return (
    <section className={styles.hero}>
      <div
        className={styles.heroBackdrop}
        style={background ? { backgroundImage: `linear-gradient(120deg, rgba(211, 47, 47, 0.23), transparent 42%), linear-gradient(90deg, rgba(0, 0, 0, 0.94), rgba(0, 0, 0, 0.55)), url("${background.image}")` } : { backgroundImage: "linear-gradient(90deg, #1a1c1c, #2f3131)" }}
      />
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">
            <ShieldCheck size={16} />
            Industrial fire safety
          </span>
          <h1>
            Fire Extinguisher Manufacturing for Global B2B Procurement
          </h1>
          <p>
            {company.legalName} supplies dry powder, CO2, water-based and
            wheeled extinguishers for distributors, industrial projects and
            facility safety programs.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#products">
              Explore Catalog
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a className={styles.secondaryButton} href={company.sourceProfile}>
              View Source Profile
            </a>
          </div>
        </div>

        <div className={styles.heroPanel}>
          <div className={styles.heroPanelTop}>
            <span className="technical">SOURCE / HZ754984</span>
            <span>VERIFIED PRODUCT DATA</span>
          </div>
          {factoryImage ? <div className={styles.heroImageWrap}>
            <Image
              alt={factoryImage.alt || company.legalName}
              className={styles.heroImage}
              fill
              priority
              sizes="(max-width: 900px) 90vw, 520px"
              src={factoryImage.image}
            />
          </div> : null}
          <div className={styles.metricGrid}>
            {metrics.map(([value, label]) => (
              <div className={styles.metric} key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCatalog({ products, categories }: { products: PublicProduct[]; categories: ProductCategory[] }) {
  return (
    <section className={styles.catalog} id="products">
      <div className={`container ${styles.sectionHead}`}>
        <span className="section-label">Technical catalog</span>
        <div>
          <h2>Extinguisher Product Families</h2>
          <p>
            Product categories and imagery are sourced from the provided Tezhi
            fire equipment profile, then structured for export buyers.
          </p>
        </div>
      </div>

      <div className={`container ${styles.catalogLayout}`}>
        <aside className={styles.filterRail}>
          <h3>Procurement Filters</h3>
          <div>
            <span>Product Categories</span>
            {categories.map((category) => (
              <label key={category.id}>
                <input defaultChecked type="checkbox" />
                {category.name}
              </label>
            ))}
          </div>
          <div>
            <span>Format</span>
            <label>
              <input defaultChecked type="checkbox" />
              Portable
            </label>
            <label>
              <input defaultChecked type="checkbox" />
              Wheeled
            </label>
            <label>
              <input defaultChecked type="checkbox" />
              Suspended
            </label>
          </div>
          <a href="#inquiry">Send Requirement</a>
        </aside>

        <div className={styles.productGrid}>
          {products.map((product) => (
            <article className={styles.productCard} key={product.id}>
              <div className={styles.statusBadge}>Certified Category</div>
              <div className={styles.productImage}>
                <Image
                  alt={product.name}
                  fill
                  sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 320px"
                  src={product.image}
                />
              </div>
              <div className={styles.productBody}>
                <div className={styles.productMeta}>
                  <span>{product.category}</span>
                  <span>{product.agent}</span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <dl className={styles.specList}>
                  <div>
                    <dt>Models</dt>
                    <dd>{product.models.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Standard</dt>
                    <dd>{product.standards.join(" / ")}</dd>
                  </div>
                  <div>
                    <dt>Charge</dt>
                    <dd>{product.charge}</dd>
                  </div>
                </dl>
                <div className={styles.productActions}>
                  <Link href={`/inquiry?product=${product.id}`}>
                    Quote this series
                  </Link>
                  <Link href={`/products/${product.id}`}>View details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className={styles.capabilities} id="capabilities">
      <div className={`container ${styles.capabilityGrid}`}>
        <div>
          <span className="section-label">Enterprise capability</span>
          <h2>Built for Technical Buyers, Not Consumer Browsing</h2>
          <p>
            The site follows the Stitch industrial design system: sharp
            geometry, high-contrast blocks, monospaced technical data and
            direct paths from catalog review to inquiry.
          </p>
        </div>
        <div className={styles.capabilityCards}>
          {capabilityItems.map((item) => {
            const Icon = item.icon;
            return (
              <article className={styles.capabilityCard} key={item.title}>
                <Icon aria-hidden="true" size={26} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Quality({ products }: { products: PublicProduct[] }) {
  const qualityRows = products.slice(0, 4).map((product) => [
    product.name,
    product.standards.join(" / "),
    product.models.join(", "),
    product.temperature
  ]);
  return (
    <section className={styles.quality} id="quality">
      <div className={`container ${styles.sectionHead}`}>
        <span className="section-label">Quality control</span>
        <div>
          <h2>Quality Documents & Specification Matrix</h2>
          <p>
            A procurement-first view of product standards plus the source
            document structure buyers expect: certificates, inspection reports,
            and operation and maintenance manuals.
          </p>
        </div>
      </div>

      <div className={`container ${styles.qualityGrid}`}>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Series</th>
                <th>Reference Standard</th>
                <th>Model Range</th>
                <th>Temperature</th>
              </tr>
            </thead>
            <tbody>
              {qualityRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.resourcePanel}>
          <h3>Buyer Resource Center</h3>
          <div className={styles.resourceCards}>
            {resourceOverview.map((item) => (
              <article className={styles.resourceCard} key={item.id}>
                {item.id === "certificates" && <FileBadge aria-hidden="true" size={24} />}
                {item.id === "inspection-reports" && <ClipboardList aria-hidden="true" size={24} />}
                {item.id === "manuals" && <BookOpenCheck aria-hidden="true" size={24} />}
                <strong>{item.count}</strong>
                <span>{item.title}</span>
                <p>{item.summary}</p>
                <div>
                  <Link href={item.href}>View</Link>
                  {item.id === "inspection-reports" && <a href={item.sourceUrl}>Source</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Inquiry({ company, images, products }: { company: CompanySettings; images: SectionImage[]; products: PublicProduct[] }) {
  const mapImage = findSectionImage(images, "inquiry", "map");
  return (
    <section className={styles.inquiry} id="inquiry">
      <div className={`container ${styles.inquiryGrid}`}>
        <div className={styles.formPanel}>
          <span className="section-label">Inquiry portal</span>
          <h2>Send a Technical Purchase Request</h2>
          <form>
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
                <select defaultValue="">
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
                placeholder="Models, certification needs, packaging, branding, destination port..."
                rows={5}
              />
            </label>
            <button type="button">
              Submit Requirement
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </form>
        </div>

        <aside className={styles.contactPanel}>
          <div>
            <h3>Direct Contact</h3>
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
          {mapImage ? <div className={styles.mapCard}>
            <Image
              alt={mapImage.alt || company.legalName}
              fill
              sizes="(max-width: 900px) 90vw, 420px"
              src={mapImage.image}
            />
          </div> : null}
          <div className={styles.contactStats}>
            <span>
              <Building2 aria-hidden="true" size={20} />
              Manufacturer
            </span>
            <span>
              <PackageCheck aria-hidden="true" size={20} />
              B2B Supply
            </span>
            <span>
              <FileText aria-hidden="true" size={20} />
              Reports
            </span>
            <span>
              <Wrench aria-hidden="true" size={20} />
              Manuals
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default async function Home() {
  const { categories, company, products, sectionImages } = await getPublicContent();
  return (
    <>
      <SiteHeader currentPath="/" />
      <main>
        <Hero company={company} images={sectionImages} productCount={products.length} />
        <ProductCatalog categories={categories} products={products} />
        <Capabilities />
        <Quality products={products} />
        <Inquiry company={company} images={sectionImages} products={products} />
      </main>
      <SiteFooter />
    </>
  );
}
