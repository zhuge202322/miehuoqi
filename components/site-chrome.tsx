import Link from "next/link";
import { Flame, Mail } from "lucide-react";
import { dictionaries, localizedPath, locales, type Locale } from "@/lib/i18n";
import { getPublicContent } from "@/lib/cms-store";
import styles from "./site-chrome.module.css";

const navItems = [
  ["home", "/"],
  ["products", "/products"],
  ["capabilities", "/about"],
  ["resources", "/resources"],
  ["inquiry", "/inquiry"]
] as const;

const englishChrome = {
  nav: {
    home: "Home",
    products: "Products",
    capabilities: "Capabilities",
    resources: "Resources",
    inquiry: "Inquiry",
    requestQuote: "Request Quote"
  },
  footer: {
    source: "Original product source",
    contact: "Contact procurement desk"
  }
};

type SiteChromeProps = {
  currentPath?: string;
  locale?: Locale;
};

function pathForLocale(targetLocale: Locale | "en", path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return targetLocale === "en" ? normalizedPath : localizedPath(targetLocale, normalizedPath);
}

export async function SiteHeader({ currentPath = "/", locale }: SiteChromeProps) {
  const { company } = await getPublicContent();
  const dictionary = locale ? dictionaries[locale] : englishChrome;
  const homeHref = locale ? localizedPath(locale, "/") : "/";
  const quoteHref = locale ? localizedPath(locale, "/inquiry") : "/inquiry";

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Link aria-label={`${company.siteName} home`} className={styles.brand} href={homeHref}>
          <span className={styles.brandMark}>
            {company.logo ? <img alt="" className={styles.brandLogo} src={company.logo} /> : <Flame aria-hidden="true" size={22} />}
          </span>
          <span>
            <strong>{company.siteName}</strong>
            <small>{company.siteTagline}</small>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.nav}>
          {navItems.map(([item, href]) => (
            <Link href={locale ? localizedPath(locale, href) : href} key={item}>
              {dictionary.nav[item]}
            </Link>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <div aria-label="Language selector" className={styles.languageSwitch}>
            <Link aria-current={!locale ? "page" : undefined} href={pathForLocale("en", currentPath)}>
              EN
            </Link>
            {locales.map((item) => (
              <Link
                aria-current={locale === item ? "page" : undefined}
                href={pathForLocale(item, currentPath)}
                key={item}
              >
                {item.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link className={styles.headerCta} href={quoteHref}>
            {dictionary.nav.requestQuote}
          </Link>
        </div>
      </div>
    </header>
  );
}

export async function SiteFooter({ locale }: SiteChromeProps) {
  const { company } = await getPublicContent();
  const dictionary = locale ? dictionaries[locale] : englishChrome;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <strong>{company.siteName} {company.siteTagline}</strong>
          <p>{company.legalName}</p>
        </div>
        <div>
          <a href={company.sourceProfile}>{dictionary.footer.source}</a>
          <a href={company.email ? `mailto:${company.email}` : `tel:${company.phone.replace(/[^+\d]/g, "")}`}>
            <Mail aria-hidden="true" size={16} />
            {dictionary.footer.contact}
          </a>
        </div>
      </div>
    </footer>
  );
}
