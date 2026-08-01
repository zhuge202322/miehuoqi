import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  ClipboardList,
  ExternalLink,
  FileBadge,
  FileCheck2,
  ShieldCheck
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { CertificateGallery } from "@/components/certificate-gallery";
import {
  inspectionReports,
  maintenanceManuals,
  manualHighlights,
  resourceOverview
} from "@/lib/resources";
import { getPublicContent } from "@/lib/cms-store";
import styles from "../subpages.module.css";

export async function generateMetadata() {
  const { company } = await getPublicContent();
  return {
    title: `Resources | ${company.siteName}`,
    description: "Qualification certificates, inspection reports, and operation and maintenance manuals for fire extinguisher products."
  };
}

function grouped<T extends { group?: string }>(items: T[]) {
  return items.reduce<Record<string, T[]>>((acc, item) => {
    const key = item.group ?? "General";
    acc[key] = [...(acc[key] ?? []), item];
    return acc;
  }, {});
}

export default async function ResourcesPage() {
  const certificateImages = (await getPublicContent()).sectionImages
    .filter((item) => item.page === "resources" && item.section === "certificates")
    .map((item) => ({ title: item.label, image: item.image, sourceUrl: item.image }));
  const resourceStats = [
    [String(certificateImages.length), "Certificate images"],
    ["23", "Inspection report indexes"],
    ["7", "Manual categories"]
  ];
  const reportGroups = grouped(inspectionReports);
  const manualGroups = grouped(maintenanceManuals);

  return (
    <>
      <SiteHeader currentPath="/resources" />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">Docs / Compliance</span>
            <div>
              <h1>Technical Resource Center</h1>
              <p>
                Qualification certificates, inspection reports, and operation
                and maintenance instructions organized for procurement,
                compliance review and distributor due diligence.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.resourceHeroGrid}`}>
            <div className={styles.panelDark}>
              <span className="section-label">Document architecture</span>
              <h2>Three-Layer Buyer Verification</h2>
              <p>
                Buyers can first verify company and product certificates, then
                match reports to exact model numbers, and finally access use and
                maintenance instructions for after-sales support.
              </p>
              <div className={styles.resourceStats}>
                {resourceStats.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.resourceOverviewGrid}>
              {resourceOverview.map((item) => (
                <article className={styles.resourceOverviewCard} key={item.id}>
                  {item.id === "certificates" && <FileBadge aria-hidden="true" size={28} />}
                  {item.id === "inspection-reports" && <ClipboardList aria-hidden="true" size={28} />}
                  {item.id === "manuals" && <BookOpenCheck aria-hidden="true" size={28} />}
                  <span className={styles.tag}>{item.label}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
            <div className={styles.cardActions}>
              <Link href={item.href}>
                View Section
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              {item.id === "inspection-reports" && (
                <a href={item.sourceUrl}>
                  Source
                  <ExternalLink aria-hidden="true" size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="certificates">
          <div className={`container ${styles.resourceSectionHead}`}>
            <div>
              <span className="section-label">Qualification certificates</span>
              <h2>Certificate Gallery</h2>
            <p>
              A visual certificate board for fast buyer confidence checks.
              The full source library contains company qualification and
              product 3C certificate images.
            </p>
          </div>
            <Link className={styles.outlineButton} href="#certificates">
              View Local Certificates
            </Link>
          </div>

          <div className="container">
            <CertificateGallery certificates={certificateImages} />
          </div>
        </section>

        <section className={styles.section} id="inspection-reports">
          <div className={`container ${styles.resourceSectionHead}`}>
            <div>
              <span className="section-label">Inspection reports</span>
              <h2>Model-Indexed Report Matrix</h2>
              <p>
                The source report center is organized by model. This page keeps
                that model-first structure so procurement teams can quickly
                match documents to SKUs.
              </p>
            </div>
            <a className={styles.outlineButton} href={resourceOverview[1].sourceUrl}>
              Open Source Reports
            </a>
          </div>

          <div className={`container ${styles.reportMatrix}`}>
            {Object.entries(reportGroups).map(([group, items]) => (
              <article className={styles.reportGroup} key={group}>
                <h3>{group}</h3>
                <div className={styles.reportList}>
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

        <section className={styles.section} id="manuals">
          <div className={`container ${styles.resourceSectionHead}`}>
            <div>
              <span className="section-label">Use and maintenance</span>
              <h2>Operation & Maintenance Library</h2>
              <p>
                Manuals are grouped by extinguisher family and now display
                English operating and maintenance instructions directly on this
                website for after-sales programs.
              </p>
            </div>
            <Link className={styles.outlineButton} href="#manuals">
              View English Manuals
            </Link>
          </div>

          <div className={`container ${styles.manualGrid}`}>
            <div className={styles.panel}>
              <span className="section-label">Manual contents</span>
              <h2>Typical Manual Sections</h2>
              <ul className={styles.checkList}>
                {manualHighlights.map((item) => (
                  <li key={item}>
                    <ShieldCheck aria-hidden="true" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.manualGroups}>
              {Object.entries(manualGroups).map(([group, items]) => (
                <article className={styles.manualGroup} key={group}>
                  <h3>{group}</h3>
                  {items.map((item) => (
                    <Link href={item.href} key={item.title}>
                      <BadgeCheck aria-hidden="true" size={18} />
                      <span>{item.title}</span>
                      <small>English manual</small>
                    </Link>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
