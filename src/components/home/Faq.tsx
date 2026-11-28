import Link from "next/link";
import { ArrowUpRight, Mail, Plus } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs, isPlaceholder, site } from "@/lib/site";

export function Faq() {
  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="shell faq-grid">
        <Reveal className="faq-intro">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title={
              <>
                Questions,
                <br />
                <em className="font-display">answered.</em>
              </>
            }
            description="Everything you need to know before starting a project. Still unsure? We're happy to talk it through."
          />

          <div className="faq-contact-card">
            <span className="faq-contact-icon">
              <Mail />
            </span>
            <div>
              <p className="faq-contact-title">Have a different question?</p>
              {isPlaceholder(site.email) ? (
                <p className="faq-contact-text placeholder-text">{site.email}</p>
              ) : (
                <a className="faq-contact-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              )}
            </div>
            <Link href="/contact" className="faq-contact-arrow" aria-label="Go to contact page">
              <ArrowUpRight />
            </Link>
          </div>
        </Reveal>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 55}>
              <details className="faq-item" name="logobeas-faq" open={index === 0}>
                <summary>
                  <span className="faq-question">{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    <Plus />
                  </span>
                </summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                  {faq.href ? (
                    <Link href={faq.href.url} className="text-link">
                      {faq.href.label}
                      <ArrowUpRight className="inline-icon" />
                    </Link>
                  ) : null}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
