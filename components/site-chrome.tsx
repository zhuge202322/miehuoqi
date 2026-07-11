import Link from "next/link";
import { Flame, Mail } from "lucide-react";
import { dictionaries, localizedPath, locales, type Locale } from "@/lib/i18n";
import { company } from "@/lib/products";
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

export function SiteHeader({ currentPath = "/", locale }: SiteChromeProps) {
  const dictionary = locale ? dictionaries[locale] : englishChrome;
  const homeHref = locale ? localizedPath(locale, "/") : "/";
  const quoteHref = locale ? localizedPath(locale, "/inquiry") : "/inquiry";

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Link aria-label="Tezhi Fire Safety home" className={styles.brand} href={homeHref}>
          <span className={styles.brandMark}>
            <Flame aria-hidden="true" size={22} />
          </span>
          <span>
            <strong>TEZHI FIRE</strong>
            <small>GLOBAL SUPPLY</small>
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

export function SiteFooter({ locale }: SiteChromeProps) {
  const dictionary = locale ? dictionaries[locale] : englishChrome;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <strong>TEZHI FIRE GLOBAL SUPPLY</strong>
          <p>{company.legalName}</p>
        </div>
        <div>
          <a href={company.sourceProfile}>{dictionary.footer.source}</a>
          <a href={company.telHref}>
            <Mail aria-hidden="true" size={16} />
            {dictionary.footer.contact}
          </a>
        </div>
      </div>
    </footer>
  );
}
