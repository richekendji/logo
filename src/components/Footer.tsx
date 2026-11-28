import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { LogoMark } from "@/components/Logo";
import { isPlaceholder, site } from "@/lib/site";

const exploreLinks = [
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="Logobeas — home">
            <LogoMark />
            <span className="logo-word">Logobeas</span>
          </Link>
          <p className="footer-copy">
            A creative studio for distinctive logo design and thoughtful brand identity.
          </p>
          <p className="footer-domain">{site.domain}</p>
        </div>

        <nav aria-label="Explore" className="footer-column">
          <p className="footer-heading">Explore</p>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal" className="footer-column">
          <p className="footer-heading">Legal</p>
          <ul>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <p className="footer-heading">Studio</p>
          <ul>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              {isPlaceholder(site.email) ? (
                <span className="placeholder-text" title="Replace with your contact email">
                  {site.email}
                </span>
              ) : (
                <a href={`mailto:${site.email}`}>{site.email}</a>
              )}
            </li>
            <li>
              {isPlaceholder(site.instagram) ? (
                <span className="placeholder-text" title="Replace with your Instagram URL">
                  {site.instagram}
                </span>
              ) : (
                <a href={site.instagram} target="_blank" rel="noreferrer noopener">
                  Instagram <ArrowUpRight className="inline-icon" />
                </a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Logobeas. All rights reserved.</p>
        <p className="footer-legal-note">
          Logo design and brand identity studio · <span>{site.domain}</span>
        </p>
      </div>
    </footer>
  );
}
