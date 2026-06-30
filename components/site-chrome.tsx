import Link from "next/link";
import { Flame, Mail } from "lucide-react";
import { company } from "@/lib/products";
import styles from "./site-chrome.module.css";

const navItems = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Capabilities", "/about"],
  ["Resources", "/resources"],
  ["Inquiry", "/inquiry"]
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Link aria-label="Tezhi Fire Safety home" className={styles.brand} href="/">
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
            <Link href={href} key={item}>
              {item}
            </Link>
          ))}
        </nav>

        <Link className={styles.headerCta} href="/inquiry">
          Request Quote
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <strong>TEZHI FIRE GLOBAL SUPPLY</strong>
          <p>{company.legalName}</p>
        </div>
        <div>
          <a href={company.sourceProfile}>Original product source</a>
          <a href={company.telHref}>
            <Mail aria-hidden="true" size={16} />
            Contact procurement desk
          </a>
        </div>
      </div>
    </footer>
  );
}
