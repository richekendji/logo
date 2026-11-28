import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Mail, Sparkle } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { isPlaceholder, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Logobeas about logo design and brand identity projects. Tell us about your brand and choose the right package.",
  alternates: { canonical: "/contact" },
};

const briefItems = [
  "Your brand or business name",
  "What your business does and who it serves",
  "The package you are considering",
  "Any styles, references, or colors you have in mind",
  "Your ideal timeline and deadline",
];

function DetailRow({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
}) {
  const placeholder = isPlaceholder(value);

  return (
    <div className="contact-detail">
      <span className="contact-detail-icon">{icon}</span>
      <div>
        <p className="contact-detail-label">{label}</p>
        {placeholder ? (
          <p className="placeholder-text contact-detail-value">{value}</p>
        ) : href ? (
          <a className="contact-detail-link" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer noopener" : undefined}>
            {value}
            <ArrowUpRight className="inline-icon" />
          </a>
        ) : (
          <p className="contact-detail-value">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-aura page-hero-aura" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Contact
          </p>
          <h1 className="page-title">
            Let&apos;s talk about <em className="font-display">your brand.</em>
          </h1>
          <p className="page-intro">
            Have a project in mind, a question about a package, or not sure where to start?
            Tell us a little about your business and we&apos;ll help you find the right fit.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="shell contact-grid">
          <Reveal className="contact-info">
            <h2 className="contact-title">Start with a conversation.</h2>
            <p className="contact-copy">
              Share your goals, your audience, and anything you&apos;ve already imagined. The
              more context you give us, the more focused the design process becomes.
            </p>

            <div className="contact-details-card" id="contact-details">
              <DetailRow
                label="Email"
                value={site.email}
                href={isPlaceholder(site.email) ? undefined : `mailto:${site.email}`}
                icon={<Mail />}
              />
              <DetailRow
                label="Response time"
                value={site.responseTime}
                icon={<Sparkle />}
              />
              <DetailRow label="Studio hours" value={site.hours} icon={<Sparkle />} />
              <DetailRow
                label="Instagram"
                value={site.instagram}
                href={isPlaceholder(site.instagram) ? undefined : site.instagram}
                icon={<ArrowUpRight />}
              />
            </div>

            {!isPlaceholder(site.email) ? (
              <a
                href={`mailto:${site.email}?subject=Logobeas%20project%20enquiry`}
                className="button button-light contact-email-button"
              >
                Email the studio
                <ArrowRight className="button-icon" />
              </a>
            ) : (
              <Link href="/#packages" className="button button-light contact-email-button">
                Browse the packages
                <ArrowRight className="button-icon" />
              </Link>
            )}
          </Reveal>

          <Reveal delay={100} className="contact-panel">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Project brief
            </p>
            <h2 className="contact-panel-title">What to include in your message</h2>
            <ol className="brief-list">
              {briefItems.map((item, index) => (
                <li key={item}>
                  <span className="brief-number">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <p className="contact-panel-note">
              Ready to begin? Choose a package and we&apos;ll confirm the next steps with you.
            </p>
            <Link href="/#packages" className="button button-outline button-block">
              Explore packages
              <ArrowRight className="button-icon" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
