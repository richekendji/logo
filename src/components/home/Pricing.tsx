import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { isRealLink, packages } from "@/lib/site";

export function Pricing() {
  const hasPendingLinks = packages.some((pkg) => !isRealLink(pkg.paymentLink));

  return (
    <section className="section pricing-section" id="packages" aria-labelledby="packages-title">
      <div className="shell">
        <Reveal>
          <div className="pricing-head">
            <SectionHeading
              id="packages-title"
              eyebrow="Packages"
              title={
                <>
                  Simple packages.
                  <br />
                  <em className="font-display">Serious design.</em>
                </>
              }
              description="One-time projects with clear deliverables. Choose the scope that fits your brand today — every package is built around your business."
            />
            <p className="pricing-head-note">
              No subscriptions
              <span aria-hidden="true">·</span>
              No templates
              <span aria-hidden="true">·</span>
              Clear scope
            </p>
          </div>
        </Reveal>

        <div className="pricing-grid">
          {packages.map((pkg, index) => {
            const ready = isRealLink(pkg.paymentLink);

            return (
              <Reveal key={pkg.id} delay={index * 80} className="pricing-reveal">
                <article className={`pricing-card${pkg.recommended ? " is-recommended" : ""}`}>
                  {pkg.recommended ? (
                    <span className="pricing-badge">
                      <span className="pricing-badge-dot" />
                      Recommended
                    </span>
                  ) : null}

                  <div className="pricing-card-head">
                    <h3 className="pricing-name">{pkg.name}</h3>
                    <p className="pricing-description">{pkg.description}</p>
                  </div>

                  <div className="pricing-price">
                    <span className="pricing-currency">$</span>
                    <span className="pricing-amount">{pkg.price}</span>
                    <span className="pricing-unit">{pkg.currency}</span>
                  </div>

                  <div className="pricing-divider" />

                  <ul className="pricing-features">
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <span className="pricing-check">
                          <Check />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="pricing-action">
                    {ready ? (
                      <a
                        href={pkg.paymentLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={`button pricing-button${pkg.recommended ? " button-light" : " button-outline"}`}
                        aria-label={`Get started with ${pkg.name}`}
                      >
                        Get Started
                        <ArrowUpRight className="button-icon" />
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className={`button pricing-button${pkg.recommended ? " button-light" : " button-outline"}`}
                        aria-label={`Get started with ${pkg.name} — contact us`}
                        data-payment-placeholder={pkg.paymentLink}
                      >
                        Get Started
                        <ArrowUpRight className="button-icon" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {hasPendingLinks ? (
          <Reveal>
            <p className="pricing-note">
              Checkout links are being finalized. Until they are connected, “Get Started”
              opens our contact page — or reach out and we&apos;ll send you a payment link.{" "}
              <Link href="/contact">Contact the studio</Link>
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
