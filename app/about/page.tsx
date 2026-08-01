import Image from "next/image";
import Link from "next/link";
import {
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Factory,
  FileBadge,
  Globe2,
  ShieldCheck
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { certifications } from "@/lib/products";
import { findSectionImage, getPublicContent } from "@/lib/cms-store";
import { resourceOverview } from "@/lib/resources";
import styles from "../subpages.module.css";

export async function generateMetadata() {
  const { company } = await getPublicContent();
  return {
    title: `About | ${company.siteName}`,
    description: `Company profile for ${company.legalName}, a manufacturer of extinguisher and fire protection products.`
  };
}

export default async function AboutPage() {
  const { company, sectionImages } = await getPublicContent();
  const factoryImage = findSectionImage(sectionImages, "about", "factory");
  return (
    <>
      <SiteHeader currentPath="/about" />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">Factory / Quality</span>
            <div>
              <h1>{company.legalName}</h1>
              <p>
                A technology-oriented fire equipment manufacturer integrating
                product development, production, sales and technical service.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.split}`}>
            <div className={styles.panel}>
              <span className="section-label">Company profile</span>
              <h2>Manufacturing Foundation</h2>
              <p>
                Based in Hejian Economic Development Zone, Hebei, the company
                focuses on fire extinguishing products and fire protection
                materials, with production experience and technical development
                capability serving commercial and industrial buyers.
              </p>
              <ul className={styles.checkList} style={{ marginTop: 24 }}>
                <li>
                  <Factory aria-hidden="true" size={18} />
                  R&D, production, sales and service integration
                </li>
                <li>
                  <ShieldCheck aria-hidden="true" size={18} />
                  National product review and quality inspection positioning
                </li>
                <li>
                  <Globe2 aria-hidden="true" size={18} />
                  Catalog structure prepared for overseas procurement
                </li>
              </ul>
            </div>

            <div className={styles.panelDark}>
              <span className="section-label">Source imagery</span>
              <h2>Factory Signal</h2>
              {factoryImage ? <div className={styles.map} style={{ aspectRatio: "16 / 10" }}>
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

        <section className={styles.section}>
          <div className={`container ${styles.panel}`}>
            <span className="section-label">Certification support</span>
            <h2>Documents Buyers Ask For</h2>
            <ul className={styles.checkList}>
              {certifications.map((cert) => (
                <li key={cert}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.resourceSectionHead}`}>
            <div>
              <span className="section-label">Compliance resources</span>
              <h2>Document Center Structure</h2>
              <p>
                The resource center separates qualification certificates,
                model-indexed inspection reports, and operation/maintenance
                manuals so buyers can review evidence by procurement stage.
              </p>
            </div>
            <Link className={styles.outlineButton} href="/resources">
              Open Resources
            </Link>
          </div>

          <div className={`container ${styles.resourceOverviewGrid}`}>
            {resourceOverview.map((item) => (
              <article className={styles.resourceOverviewCard} key={item.id}>
                {item.id === "certificates" && <FileBadge aria-hidden="true" size={28} />}
                {item.id === "inspection-reports" && <ClipboardList aria-hidden="true" size={28} />}
                {item.id === "manuals" && <BookOpenCheck aria-hidden="true" size={28} />}
                <span className={styles.tag}>{item.label}</span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <div className={styles.cardActions}>
                  <Link href={item.href}>View Section</Link>
                  {item.id === "inspection-reports" && <a href={item.sourceUrl}>Source</a>}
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
