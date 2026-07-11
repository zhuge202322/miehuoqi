import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Gauge,
  ShieldAlert,
  ShieldCheck,
  Wrench
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getMaintenanceManual, maintenanceManuals } from "@/lib/resources";
import styles from "../../../subpages.module.css";

type ManualPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return maintenanceManuals.map((manual) => ({ slug: manual.slug }));
}

export async function generateMetadata({ params }: ManualPageProps) {
  const { slug } = await params;
  const manual = getMaintenanceManual(slug);

  if (!manual) {
    return {
      title: "Manual Not Found | Tezhi Fire Safety"
    };
  }

  return {
    title: `${manual.productFamily} Manual | Tezhi Fire Safety`,
    description: manual.summary
  };
}

export default async function ManualPage({ params }: ManualPageProps) {
  const { slug } = await params;
  const manual = getMaintenanceManual(slug);

  if (!manual) {
    notFound();
  }

  return (
    <>
      <SiteHeader currentPath={`/resources/manuals/${manual.slug}`} />
      <main>
        <section className={styles.pageHero}>
          <div className={`container ${styles.pageHeroInner}`}>
            <span className="eyebrow">English Manual</span>
            <div>
              <h1>{manual.productFamily}</h1>
              <p>{manual.summary}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.manualDetailGrid}`}>
            <aside className={styles.manualSidebar}>
              <Link className={styles.backLink} href="/resources#manuals">
                <ArrowLeft aria-hidden="true" size={16} />
                Back to manuals
              </Link>

              <div className={styles.manualFactCard}>
                <span className="section-label">Manual file</span>
                <h2>{manual.title}</h2>
                <dl>
                  <div>
                    <dt>Format</dt>
                    <dd>{manual.format}</dd>
                  </div>
                  <div>
                    <dt>Agent</dt>
                    <dd>{manual.agent}</dd>
                  </div>
                  <div>
                    <dt>Type</dt>
                    <dd>{manual.type}</dd>
                  </div>
                </dl>
              </div>

              <div className={styles.manualFactCard}>
                <span className="section-label">Referenced standards</span>
                <ul className={styles.manualPills}>
                  {manual.standards.map((standard) => (
                    <li key={standard}>{standard}</li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className={styles.manualArticle}>
              <section className={styles.manualSection}>
                <div className={styles.manualSectionTitle}>
                  <Gauge aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">Operation</span>
                    <h2>Operating Method</h2>
                  </div>
                </div>
                <ol className={styles.stepList}>
                  {manual.operatingSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>

              {manual.sections.map((section) => (
                <section className={styles.manualSection} key={section.title}>
                  <div className={styles.manualSectionTitle}>
                    <FileText aria-hidden="true" size={22} />
                    <div>
                      <span className="section-label">Instruction</span>
                      <h2>{section.title}</h2>
                    </div>
                  </div>
                  <p>{section.body}</p>
                  <ul className={styles.manualBulletList}>
                    {section.bullets.map((item) => (
                      <li key={item}>
                        <ShieldCheck aria-hidden="true" size={18} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <section className={styles.manualSection}>
                <div className={styles.manualSectionTitle}>
                  <Wrench aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">Maintenance</span>
                    <h2>Service and Maintenance Checks</h2>
                  </div>
                </div>
                <ul className={styles.manualBulletList}>
                  {manual.maintenanceChecks.map((item) => (
                    <li key={item}>
                      <ClipboardCheck aria-hidden="true" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={`${styles.manualSection} ${styles.warningSection}`}>
                <div className={styles.manualSectionTitle}>
                  <ShieldAlert aria-hidden="true" size={22} />
                  <div>
                    <span className="section-label">Safety</span>
                    <h2>Important Safety Notes</h2>
                  </div>
                </div>
                <ul className={styles.manualBulletList}>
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
      <SiteFooter />
    </>
  );
}
