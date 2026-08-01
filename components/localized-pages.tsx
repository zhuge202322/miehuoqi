import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Building2,
  ClipboardCheck,
  ClipboardList,
  ExternalLink,
  Factory,
  FileBadge,
  FileCheck2,
  FileText,
  Gauge,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Wrench
} from "lucide-react";
import { CertificateGallery } from "@/components/certificate-gallery";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import homeStyles from "@/app/page.module.css";
import subStyles from "@/app/subpages.module.css";
import {
  getDictionary,
  getLocalizedCertificates,
  getLocalizedInspectionReports,
  getLocalizedManualHighlights,
  getLocalizedManuals,
  getLocalizedProducts,
  getLocalizedResourceOverview,
  localizedPath,
  type Locale,
  type LocalizedProduct
} from "@/lib/i18n";
import { findSectionImage, getPublicContent } from "@/lib/cms-store";
import type { MaintenanceManual } from "@/lib/resources";

const capabilityIcons = [Factory, ClipboardCheck, Globe2] as const;

function grouped<T extends { group?: string }>(items: T[]) {
  return items.reduce<Record<string, T[]>>((acc, item) => {
    const key = item.group ?? "General";
    acc[key] = [...(acc[key] ?? []), item];
    return acc;
  }, {});
}

function ResourceIcon({ id, size = 28 }: { id: string; size?: number }) {
  if (id === "certificates") {
    return <FileBadge aria-hidden="true" size={size} />;
  }

  if (id === "inspection-reports") {
    return <ClipboardList aria-hidden="true" size={size} />;
  }

  return <BookOpenCheck aria-hidden="true" size={size} />;
}

export async function LocalizedHomePage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const products = await getLocalizedProducts(locale);
  const { company, sectionImages } = await getPublicContent();
  const heroBackground = findSectionImage(sectionImages, "home", "hero-background");
  const heroFactory = findSectionImage(sectionImages, "home", "hero-factory");
  const mapImage = findSectionImage(sectionImages, "inquiry", "map");
  const metricValues = [String(products.length), "GB", "B2B", "24H"] as const;
  const resources = getLocalizedResourceCards(locale);
  const agentFilters = Array.from(new Set(products.map((product) => product.agent)));
  const formatFilters = Array.from(new Set(products.map((product) => product.format)));
  const qualityRows = products.slice(0, 4).map((product) => [
    product.name,
    product.standards.join(" / "),
    product.models.join(", "),
    product.temperature
  ]);

  return (
    <>
      <SiteHeader currentPath="/" locale={locale} />
      <main>
        <section className={homeStyles.hero}>
          <div
            className={homeStyles.heroBackdrop}
            style={heroBackground ? { backgroundImage: `linear-gradient(120deg, rgba(211, 47, 47, 0.23), transparent 42%), linear-gradient(90deg, rgba(0, 0, 0, 0.94), rgba(0, 0, 0, 0.55)), url("${heroBackground.image}")` } : { backgroundImage: "linear-gradient(90deg, #1a1c1c, #2f3131)" }}
          />
          <div className={`container ${homeStyles.heroGrid}`}>
            <div className={homeStyles.heroCopy}>
              <span className="eyebrow">
                <ShieldCheck size={16} />
                {dictionary.home.eyebrow}
              </span>
              <h1>{dictionary.home.title}</h1>
              <p>{dictionary.home.intro}</p>
              <div className={homeStyles.heroActions}>
                <a className={homeStyles.primaryButton} href="#products">
                  {dictionary.home.explore}
                  <ArrowRight aria-hidden="true" size={18} />
                </a>
                <a className={homeStyles.secondaryButton} href={company.sourceProfile}>
                  {dictionary.home.source}
                </a>
              </div>
            </div>

            <div className={homeStyles.heroPanel}>
              <div className={homeStyles.heroPanelTop}>
                <span className="technical">SOURCE / HZ754984</span>
                <span>{dictionary.home.verified}</span>
              </div>
              {heroFactory ? <div className={homeStyles.heroImageWrap}>
                <Image
                  alt={heroFactory.alt || company.legalName}
                  className={homeStyles.heroImage}
                  fill
                  priority
                  sizes="(max-width: 900px) 90vw, 520px"
                  src={heroFactory.image}
                />
              </div> : null}
              <div className={homeStyles.metricGrid}>
                {dictionary.home.metrics.map((label, index) => (
                  <div className={homeStyles.metric} key={label}>
                    <strong>{metricValues[index]}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={homeStyles.catalog} id="products">
          <div className={`container ${homeStyles.sectionHead}`}>
            <span className="section-label">{dictionary.home.catalogLabel}</span>
            <div>
              <h2>{dictionary.home.catalogTitle}</h2>
              <p>{dictionary.home.catalogText}</p>
            </div>
          </div>

          <div className={`container ${homeStyles.catalogLayout}`}>
            <aside className={homeStyles.filterRail}>
              <h3>{dictionary.home.filtersTitle}</h3>
              <div>
                <span>{dictionary.home.suppressionAgent}</span>
                {agentFilters.map((agent) => (
                  <label key={agent}>
                    <input defaultChecked type="checkbox" />
                    {agent}
                  </label>
                ))}
              </div>
              <div>
                <span>{dictionary.home.format}</span>
                {formatFilters.map((format) => (
                  <label key={format}>
                    <input defaultChecked type="checkbox" />
                    {format}
                  </label>
                ))}
              </div>
              <a href="#inquiry">{dictionary.home.sendRequirement}</a>
            </aside>

            <div className={homeStyles.productGrid}>
              {products.map((product) => (
                <article className={homeStyles.productCard} key={product.id}>
                  <div className={homeStyles.statusBadge}>{dictionary.home.certified}</div>
                  <div className={homeStyles.productImage}>
                    <Image
                      alt={product.name}
                      fill
                      sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 320px"
                      src={product.image}
                    />
                  </div>
                  <div className={homeStyles.productBody}>
                    <div className={homeStyles.productMeta}>
                      <span>{product.category}</span>
                      <span>{product.agent}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <p>{product.summary}</p>
                    <dl className={homeStyles.specList}>
                      <div>
                        <dt>{dictionary.home.models}</dt>
                        <dd>{product.models.join(", ")}</dd>
                      </div>
                      <div>
                        <dt>{dictionary.home.standard}</dt>
                        <dd>{product.standards.join(" / ")}</dd>
                      </div>
                      <div>
                        <dt>{dictionary.home.charge}</dt>
                        <dd>{product.charge}</dd>
                      </div>
                    </dl>
                    <div className={homeStyles.productActions}>
                      <Link href={localizedPath(locale, `/inquiry?product=${product.id}`)}>
                        {dictionary.home.quoteSeries}
                      </Link>
                      <Link href={localizedPath(locale, `/products/${product.id}`)}>
                        {dictionary.home.viewDetails}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={homeStyles.capabilities} id="capabilities">
          <div className={`container ${homeStyles.capabilityGrid}`}>
            <div>
              <span className="section-label">{dictionary.home.capabilityLabel}</span>
              <h2>{dictionary.home.capabilityTitle}</h2>
              <p>{dictionary.home.capabilityText}</p>
            </div>
            <div className={homeStyles.capabilityCards}>
              {dictionary.home.capabilityItems.map(([title, text], index) => {
                const Icon = capabilityIcons[index];
                return (
                  <article className={homeStyles.capabilityCard} key={title}>
                    <Icon aria-hidden="true" size={26} />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className={homeStyles.quality} id="quality">
          <div className={`container ${homeStyles.sectionHead}`}>
            <span className="section-label">{dictionary.home.qualityLabel}</span>
            <div>
              <h2>{dictionary.home.qualityTitle}</h2>
              <p>{dictionary.home.qualityText}</p>
            </div>
          </div>

          <div className={`container ${homeStyles.qualityGrid}`}>
            <div className={homeStyles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>{dictionary.productFields.category}</th>
                    <th>{dictionary.productFields.standards}</th>
                    <th>{dictionary.productFields.models}</th>
                    <th>{dictionary.productFields.temperature}</th>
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

            <div className={homeStyles.resourcePanel}>
              <h3>{dictionary.home.resourceTitle}</h3>
              <div className={homeStyles.resourceCards}>
                {resources.map((item) => (
                  <article className={homeStyles.resourceCard} key={item.id}>
                    <ResourceIcon id={item.id} size={24} />
                    <strong>{item.count}</strong>
                    <span>{item.title}</span>
                    <p>{item.summary}</p>
                    <div>
                      <Link href={item.href}>{dictionary.resources.viewSection}</Link>
                      {item.id === "inspection-reports" && (
                        <a href={item.sourceUrl}>{dictionary.resources.source}</a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={homeStyles.inquiry} id="inquiry">
          <div className={`container ${homeStyles.inquiryGrid}`}>
            <div className={homeStyles.formPanel}>
              <span className="section-label">{dictionary.home.inquiryLabel}</span>
              <h2>{dictionary.home.inquiryTitle}</h2>
              <form>
                <div className={homeStyles.formRow}>
                  <label>
                    {dictionary.forms.fullName}
                    <input placeholder={dictionary.forms.fullNamePlaceholder} type="text" />
                  </label>
                  <label>
                    {dictionary.forms.company}
                    <input placeholder={dictionary.forms.companyPlaceholder} type="text" />
                  </label>
                </div>
                <div className={homeStyles.formRow}>
                  <label>
                    {dictionary.forms.email}
                    <input placeholder="name@company.com" type="email" />
                  </label>
                  <label>
                    {dictionary.forms.country}
                    <input placeholder={dictionary.forms.countryPlaceholder} type="text" />
                  </label>
                </div>
                <div className={homeStyles.formRow}>
                  <label>
                    {dictionary.forms.productInterest}
                    <select defaultValue="">
                      <option disabled value="">
                        {dictionary.forms.selectProduct}
                      </option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {dictionary.forms.quantity}
                    <input placeholder={dictionary.forms.quantityPlaceholder} type="text" />
                  </label>
                </div>
                <label>
                  {dictionary.forms.requirement}
                  <textarea placeholder={dictionary.forms.requirementPlaceholder} rows={5} />
                </label>
                <button type="button">
                  {dictionary.forms.submit}
                  <ArrowRight aria-hidden="true" size={18} />
                </button>
              </form>
            </div>

            <aside className={homeStyles.contactPanel}>
              <div>
                <h3>{dictionary.home.directContact}</h3>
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
              {mapImage ? <div className={homeStyles.mapCard}>
                <Image
                  alt={mapImage.alt || company.legalName}
                  fill
                  sizes="(max-width: 900px) 90vw, 420px"
                  src={mapImage.image}
                />
              </div> : null}
              <div className={homeStyles.contactStats}>
                <span>
                  <Building2 aria-hidden="true" size={20} />
                  {dictionary.home.manufacturer}
                </span>
                <span>
                  <PackageCheck aria-hidden="true" size={20} />
                  {dictionary.home.b2bSupply}
                </span>
                <span>
                  <FileText aria-hidden="true" size={20} />
                  {dictionary.home.reports}
                </span>
                <span>
                  <Wrench aria-hidden="true" size={20} />
                  {dictionary.home.manuals}
                </span>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function LocalizedProductsPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const products = await getLocalizedProducts(locale);

  return (
    <>
      <SiteHeader currentPath="/products" locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{dictionary.productsPage.eyebrow}</span>
            <div>
              <h1>{dictionary.productsPage.title}</h1>
              <p>{dictionary.productsPage.description}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.productList}`}>
            {products.map((product) => (
              <article className={subStyles.productCard} key={product.id}>
                <div className={subStyles.productImage}>
                  <Image
                    alt={product.name}
                    fill
                    sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw"
                    src={product.image}
                  />
                </div>
                <div className={subStyles.productBody}>
                  <div className={subStyles.productMeta}>
                    <span>{product.category}</span>
                    <span>{product.agent}</span>
                  </div>
                  <h2>{product.name}</h2>
                  <p>{product.summary}</p>
                  <div className={subStyles.cardActions}>
                    <Link href={localizedPath(locale, `/products/${product.id}`)}>
                      {dictionary.productFields.details}
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                    <Link href={localizedPath(locale, `/inquiry?product=${product.id}`)}>
                      {dictionary.productFields.quote}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function LocalizedProductDetailPage({
  locale,
  product
}: {
  locale: Locale;
  product: LocalizedProduct;
}) {
  const dictionary = getDictionary(locale);
  const products = await getLocalizedProducts(locale);
  const rows = [
    [dictionary.productFields.category, product.category],
    [dictionary.productFields.agent, product.agent],
    [dictionary.productFields.format, product.format],
    [dictionary.productFields.models, product.models.join(", ")],
    [dictionary.productFields.standards, product.standards.join(" / ")],
    [dictionary.productFields.temperature, product.temperature],
    [dictionary.productFields.pressure, product.pressure],
    [dictionary.productFields.charge, product.charge],
    [dictionary.productFields.rating, product.rating]
  ];
  const recommendedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const score = (item: LocalizedProduct) =>
        (item.agent === product.agent ? 2 : 0) + (item.format === product.format ? 1 : 0);

      return score(b) - score(a);
    })
    .slice(0, 3);

  return (
    <>
      <SiteHeader currentPath={`/products/${product.id}`} locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{product.agent}</span>
            <div>
              <h1>{product.name}</h1>
              <p>{product.summary}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.detailGrid}`}>
            <div className={subStyles.detailImage}>
              <Image
                alt={product.name}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 520px"
                src={product.image}
              />
            </div>

            <div className={`${subStyles.panel} ${subStyles.detailSpecPanel}`}>
              <span className="section-label">{dictionary.productDetail.specRecord}</span>
              <h2>{dictionary.productDetail.technicalData}</h2>
              <div className={subStyles.models}>
                {product.models.map((model) => (
                  <span className={subStyles.tag} key={model}>
                    {model}
                  </span>
                ))}
              </div>
              <div className={subStyles.specTable}>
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
              <div className={subStyles.cardActions}>
                <Link href={localizedPath(locale, `/inquiry?product=${product.id}`)}>
                  {dictionary.productFields.requestQuote}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <a href={product.sourceUrl}>{dictionary.productFields.source}</a>
              </div>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.resourceSectionHead}`}>
            <div>
              <span className="section-label">{dictionary.productDetail.recommendedLabel}</span>
              <h2>{dictionary.productDetail.recommendedTitle}</h2>
              <p>{dictionary.productDetail.recommendedText}</p>
            </div>
            <Link className={subStyles.outlineButton} href={localizedPath(locale, "/products")}>
              {dictionary.productFields.allProducts}
            </Link>
          </div>

          <div className={`container ${subStyles.recommendedGrid}`}>
            {recommendedProducts.map((item) => (
              <article className={subStyles.recommendedCard} key={item.id}>
                <Link
                  className={subStyles.recommendedImage}
                  href={localizedPath(locale, `/products/${item.id}`)}
                >
                  <Image
                    alt={item.name}
                    fill
                    sizes="(max-width: 760px) 92vw, (max-width: 1100px) 30vw, 360px"
                    src={item.image}
                  />
                </Link>
                <div className={subStyles.recommendedBody}>
                  <div className={subStyles.productMeta}>
                    <span>{item.agent}</span>
                    <span>{item.format}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <Link href={localizedPath(locale, `/products/${item.id}`)}>
                    {dictionary.productFields.viewProduct}
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function LocalizedAboutPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const resources = getLocalizedResourceCards(locale);
  const { company, sectionImages } = await getPublicContent();
  const factoryImage = findSectionImage(sectionImages, "about", "factory");

  return (
    <>
      <SiteHeader currentPath="/about" locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{dictionary.about.eyebrow}</span>
            <div>
              <h1>{dictionary.about.title}</h1>
              <p>{dictionary.about.description}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.split}`}>
            <div className={subStyles.panel}>
              <span className="section-label">{dictionary.about.profileLabel}</span>
              <h2>{dictionary.about.profileTitle}</h2>
              <p>{dictionary.about.profileText}</p>
              <ul className={subStyles.checkList} style={{ marginTop: 24 }}>
                {dictionary.about.bullets.map((item, index) => {
                  const Icon = [Factory, ShieldCheck, Globe2][index];
                  return (
                    <li key={item}>
                      <Icon aria-hidden="true" size={18} />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={subStyles.panelDark}>
              <span className="section-label">{dictionary.about.imageLabel}</span>
              <h2>{dictionary.about.imageTitle}</h2>
              {factoryImage ? <div className={subStyles.map} style={{ aspectRatio: "16 / 10" }}>
                <Image
                  alt={factoryImage.alt || company.legalName}
                  fill
                  sizes="(max-width: 900px) 90vw, 620px"
                  src={factoryImage.image}
                />
              </div> : null}
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.panel}`}>
            <span className="section-label">{dictionary.about.certLabel}</span>
            <h2>{dictionary.about.certTitle}</h2>
            <ul className={subStyles.checkList}>
              {dictionary.about.certifications.map((cert) => (
                <li key={cert}>
                  <CheckCircleIcon />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.resourceSectionHead}`}>
            <div>
              <span className="section-label">{dictionary.about.resourcesLabel}</span>
              <h2>{dictionary.about.resourcesTitle}</h2>
              <p>{dictionary.about.resourcesText}</p>
            </div>
            <Link className={subStyles.outlineButton} href={localizedPath(locale, "/resources")}>
              {dictionary.about.openResources}
            </Link>
          </div>

          <div className={`container ${subStyles.resourceOverviewGrid}`}>
            {resources.map((item) => (
              <article className={subStyles.resourceOverviewCard} key={item.id}>
                <ResourceIcon id={item.id} />
                <span className={subStyles.tag}>{item.label}</span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <div className={subStyles.cardActions}>
                  <Link href={item.href}>{dictionary.resources.viewSection}</Link>
                  {item.id === "inspection-reports" && (
                    <a href={item.sourceUrl}>{dictionary.resources.source}</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function LocalizedResourcesPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const resources = getLocalizedResourceCards(locale);
  const reports = getLocalizedInspectionReports(locale);
  const manuals = await getLocalizedManuals(locale);
  const certificates = await getLocalizedCertificates(locale);
  const reportGroups = grouped(reports);
  const manualGroups = grouped(manuals);
  const stats = [
    [String(certificates.length), dictionary.resources.stats[0]],
    ["23", dictionary.resources.stats[1]],
    ["7", dictionary.resources.stats[2]]
  ];

  return (
    <>
      <SiteHeader currentPath="/resources" locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{dictionary.resources.eyebrow}</span>
            <div>
              <h1>{dictionary.resources.title}</h1>
              <p>{dictionary.resources.description}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.resourceHeroGrid}`}>
            <div className={subStyles.panelDark}>
              <span className="section-label">{dictionary.resources.architecture}</span>
              <h2>{dictionary.resources.verification}</h2>
              <p>{dictionary.resources.verificationText}</p>
              <div className={subStyles.resourceStats}>
                {stats.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={subStyles.resourceOverviewGrid}>
              {resources.map((item) => (
                <article className={subStyles.resourceOverviewCard} key={item.id}>
                  <ResourceIcon id={item.id} />
                  <span className={subStyles.tag}>{item.label}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <div className={subStyles.cardActions}>
                    <Link href={item.href}>
                      {dictionary.resources.viewSection}
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                    {item.id === "inspection-reports" && (
                      <a href={item.sourceUrl}>
                        {dictionary.resources.source}
                        <ExternalLink aria-hidden="true" size={15} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={subStyles.section} id="certificates">
          <div className={`container ${subStyles.resourceSectionHead}`}>
            <div>
              <span className="section-label">{dictionary.resources.certificates}</span>
              <h2>{dictionary.resources.certificatesTitle}</h2>
              <p>{dictionary.resources.certificatesText}</p>
            </div>
            <Link className={subStyles.outlineButton} href="#certificates">
              {dictionary.resources.viewLocalCertificates}
            </Link>
          </div>

          <div className="container">
            <CertificateGallery
              certificates={certificates}
              labels={{
                close: dictionary.resources.closePreview,
                next: dictionary.resources.next,
                open: dictionary.resources.openCertificate,
                previous: dictionary.resources.previous
              }}
            />
          </div>
        </section>

        <section className={subStyles.section} id="inspection-reports">
          <div className={`container ${subStyles.resourceSectionHead}`}>
            <div>
              <span className="section-label">{dictionary.resources.reports}</span>
              <h2>{dictionary.resources.reportsTitle}</h2>
              <p>{dictionary.resources.reportsText}</p>
            </div>
            <a className={subStyles.outlineButton} href={resources[1].sourceUrl}>
              {dictionary.resources.openReports}
            </a>
          </div>

          <div className={`container ${subStyles.reportMatrix}`}>
            {Object.entries(reportGroups).map(([group, items]) => (
              <article className={subStyles.reportGroup} key={group}>
                <h3>{group}</h3>
                <div className={subStyles.reportList}>
                  {items.map((item) => (
                    <a href={item.href} key={item.title}>
                      <span>
                        <FileCheck2 aria-hidden="true" size={17} />
                        {item.title}
                      </span>
                      <small>{item.type}</small>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={subStyles.section} id="manuals">
          <div className={`container ${subStyles.resourceSectionHead}`}>
            <div>
              <span className="section-label">{dictionary.resources.manuals}</span>
              <h2>{dictionary.resources.manualsTitle}</h2>
              <p>{dictionary.resources.manualsText}</p>
            </div>
            <Link className={subStyles.outlineButton} href="#manuals">
              {dictionary.resources.viewManuals}
            </Link>
          </div>

          <div className={`container ${subStyles.manualGrid}`}>
            <div className={subStyles.panel}>
              <span className="section-label">{dictionary.resources.manualContents}</span>
              <h2>{dictionary.resources.typicalSections}</h2>
              <ul className={subStyles.checkList}>
                {getLocalizedManualHighlights(locale).map((item) => (
                  <li key={item}>
                    <ShieldCheck aria-hidden="true" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={subStyles.manualGroups}>
              {Object.entries(manualGroups).map(([group, items]) => (
                <article className={subStyles.manualGroup} key={group}>
                  <h3>{group}</h3>
                  {items.map((item) => (
                    <Link href={item.href} key={item.title}>
                      <BadgeCheck aria-hidden="true" size={18} />
                      <span>{item.title}</span>
                      <small>{dictionary.resources.localManual}</small>
                    </Link>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export function LocalizedManualPage({
  locale,
  manual
}: {
  locale: Locale;
  manual: MaintenanceManual;
}) {
  const dictionary = getDictionary(locale);

  return (
    <>
      <SiteHeader currentPath={`/resources/manuals/${manual.slug}`} locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{dictionary.manual.englishManual}</span>
            <div>
              <h1>{manual.productFamily}</h1>
              <p>{manual.summary}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.manualDetailGrid}`}>
            <aside className={subStyles.manualSidebar}>
              <Link className={subStyles.backLink} href={localizedPath(locale, "/resources#manuals")}>
                <ArrowLeft aria-hidden="true" size={16} />
                {dictionary.manual.back}
              </Link>

              <div className={subStyles.manualFactCard}>
                <span className="section-label">{dictionary.manual.manualFile}</span>
                <h2>{manual.title}</h2>
                <dl>
                  <div>
                    <dt>{dictionary.productFields.format}</dt>
                    <dd>{manual.format}</dd>
                  </div>
                  <div>
                    <dt>{dictionary.productFields.agent}</dt>
                    <dd>{manual.agent}</dd>
                  </div>
                  <div>
                    <dt>{dictionary.manual.type}</dt>
                    <dd>{manual.type}</dd>
                  </div>
                </dl>
              </div>

              <div className={subStyles.manualFactCard}>
                <span className="section-label">{dictionary.manual.referencedStandards}</span>
                <ul className={subStyles.manualPills}>
                  {manual.standards.map((standard) => (
                    <li key={standard}>{standard}</li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className={subStyles.manualArticle}>
              <section className={subStyles.manualSection}>
                <div className={subStyles.manualSectionTitle}>
                  <Gauge aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">{dictionary.manual.operation}</span>
                    <h2>{dictionary.manual.operatingMethod}</h2>
                  </div>
                </div>
                <ol className={subStyles.stepList}>
                  {manual.operatingSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>

              {manual.sections.map((section) => (
                <section className={subStyles.manualSection} key={section.title}>
                  <div className={subStyles.manualSectionTitle}>
                    <FileText aria-hidden="true" size={22} />
                    <div>
                      <span className="section-label">{dictionary.manual.instruction}</span>
                      <h2>{section.title}</h2>
                    </div>
                  </div>
                  <p>{section.body}</p>
                  <ul className={subStyles.manualBulletList}>
                    {section.bullets.map((item) => (
                      <li key={item}>
                        <ShieldCheck aria-hidden="true" size={18} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <section className={subStyles.manualSection}>
                <div className={subStyles.manualSectionTitle}>
                  <Wrench aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">{dictionary.manual.maintenance}</span>
                    <h2>{dictionary.manual.checks}</h2>
                  </div>
                </div>
                <ul className={subStyles.manualBulletList}>
                  {manual.maintenanceChecks.map((item) => (
                    <li key={item}>
                      <ClipboardCheck aria-hidden="true" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={`${subStyles.manualSection} ${subStyles.warningSection}`}>
                <div className={subStyles.manualSectionTitle}>
                  <ShieldAlert aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">{dictionary.manual.safety}</span>
                    <h2>{dictionary.manual.safetyNotes}</h2>
                  </div>
                </div>
                <ul className={subStyles.manualBulletList}>
                  {manual.safetyNotes.map((item) => (
                    <li key={item}>
                      <ShieldAlert aria-hidden="true" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function LocalizedInquiryPage({
  locale,
  selectedProduct
}: {
  locale: Locale;
  selectedProduct?: LocalizedProduct;
}) {
  const dictionary = getDictionary(locale);
  const products = await getLocalizedProducts(locale);
  const { company, sectionImages } = await getPublicContent();
  const mapImage = findSectionImage(sectionImages, "inquiry", "map");

  return (
    <>
      <SiteHeader currentPath="/inquiry" locale={locale} />
      <main>
        <section className={subStyles.pageHero}>
          <div className={`container ${subStyles.pageHeroInner}`}>
            <span className="eyebrow">{dictionary.inquiry.eyebrow}</span>
            <div>
              <h1>{dictionary.inquiry.title}</h1>
              <p>{dictionary.inquiry.description}</p>
            </div>
          </div>
        </section>

        <section className={subStyles.section}>
          <div className={`container ${subStyles.split}`}>
            <div className={subStyles.panel}>
              <span className="section-label">{dictionary.inquiry.requestLabel}</span>
              <h2>{dictionary.inquiry.procurementTitle}</h2>
              <form className={subStyles.form}>
                <div className={subStyles.formRow}>
                  <label>
                    {dictionary.forms.fullName}
                    <input placeholder={dictionary.forms.fullNamePlaceholder} type="text" />
                  </label>
                  <label>
                    {dictionary.forms.company}
                    <input placeholder={dictionary.forms.companyPlaceholder} type="text" />
                  </label>
                </div>
                <div className={subStyles.formRow}>
                  <label>
                    {dictionary.forms.email}
                    <input placeholder="name@company.com" type="email" />
                  </label>
                  <label>
                    {dictionary.forms.country}
                    <input placeholder={dictionary.forms.countryPlaceholder} type="text" />
                  </label>
                </div>
                <div className={subStyles.formRow}>
                  <label>
                    {dictionary.forms.productInterest}
                    <select defaultValue={selectedProduct?.id ?? ""}>
                      <option disabled value="">
                        {dictionary.forms.selectProduct}
                      </option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {dictionary.forms.quantity}
                    <input placeholder={dictionary.forms.quantityPlaceholder} type="text" />
                  </label>
                </div>
                <label>
                  {dictionary.forms.requirement}
                  <textarea
                    defaultValue={
                      selectedProduct
                        ? `${dictionary.forms.interestedProduct}: ${selectedProduct.name}\n${dictionary.productFields.models}: ${selectedProduct.models.join(", ")}`
                        : ""
                    }
                    placeholder={dictionary.forms.requirementPlaceholder}
                    rows={7}
                  />
                </label>
                <button className={subStyles.button} type="button">
                  {dictionary.forms.submit}
                </button>
              </form>
            </div>

            <aside className={subStyles.panelDark}>
              <span className="section-label">{dictionary.inquiry.contactLabel}</span>
              <h2>{dictionary.inquiry.directTitle}</h2>
              <div className={subStyles.contactStack}>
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
              {mapImage ? <div className={subStyles.map}>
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
      <SiteFooter locale={locale} />
    </>
  );
}

function getLocalizedResourceCards(locale: Locale) {
  return getLocalizedResourceOverview(locale);
}

function CheckCircleIcon() {
  return <ShieldCheck aria-hidden="true" size={18} />;
}
