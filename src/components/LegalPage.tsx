import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { isPlaceholder, site } from "@/lib/site";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

const relatedLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Contact", href: "/contact" },
];

export function LegalPage({ eyebrow, title, intro, children }: LegalPageProps) {
  return (
    <>
      <section className="page-hero">
        <div className="hero-aura page-hero-aura" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="page-title">{title}</h1>
          <p className="page-intro">{intro}</p>
          <p className="legal-updated">
            Last updated: <span className="placeholder-inline">{site.effectiveDate}</span>
          </p>
        </div>
      </section>

      <div className="shell legal-layout">
        <article className="legal-prose">{children}</article>

        <aside className="legal-aside">
          <div className="aside-card">
            <p className="aside-label">Questions about this policy?</p>
            <p className="aside-copy">
              If anything here is unclear, contact the studio and we&apos;ll be glad to help.
            </p>
            {isPlaceholder(site.email) ? (
              <p className="placeholder-text">{site.email}</p>
            ) : (
              <a href={`mailto:${site.email}`} className="text-link">
                {site.email}
                <ArrowUpRight className="inline-icon" />
              </a>
            )}
            <Link href="/contact" className="button button-outline button-block aside-button">
              Contact page
            </Link>
          </div>

          <nav className="aside-nav" aria-label="Legal pages">
            <p className="aside-label">Documents</p>
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className="aside-nav-link">
                {link.label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
