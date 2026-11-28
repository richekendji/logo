import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function CallToAction() {
  return (
    <section className="section cta-section" aria-labelledby="cta-title">
      <div className="shell">
        <Reveal>
          <div className="cta-panel">
            <div className="cta-glow" aria-hidden="true" />
            <div className="cta-mark" aria-hidden="true">
              lb
            </div>
            <div className="cta-content">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Start a project
              </p>
              <h2 id="cta-title" className="cta-title">
                Let&apos;s create a logo your
                <br />
                customers <em className="font-display">remember.</em>
              </h2>
              <p className="cta-copy">
                Tell us about your brand and we&apos;ll help you choose the right package —
                then get straight to work.
              </p>
              
              <div className="cta-actions">
                <Link href="/#packages" className="button button-light">
                  Explore packages
                  <ArrowRight className="button-icon" />
                </Link>
                <Link href="/contact" className="button button-ghost">
                  Talk to us
                  <ArrowUpRight className="button-icon" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}