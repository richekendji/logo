import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

const heroPoints = ["Original concepts", "Vector-ready files", "Tailored to your brand"];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-aura" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="shell hero-grid">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Independent logo design studio
            </p>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="hero-title">
              Your Brand Deserves a Logo That <em className="font-display">Stands Out</em>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="hero-subtitle">
              We create unique, professional logo designs that help businesses build a
              memorable identity.
            </p>
          </Reveal>

          <Reveal delay={210}>
            <div className="hero-actions">
              <Link href="/#packages" className="button button-light">
                Explore Our Packages
                <ArrowRight className="button-icon" />
              </Link>
              <Link href="/#process" className="button button-ghost">
                See how it works
                <ArrowUpRight className="button-icon" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <ul className="hero-points" aria-label="Studio highlights">
              {heroPoints.map((point) => (
                <li key={point}>
                  <Check className="hero-check" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={180} className="hero-visual">
          <div className="showcase" aria-hidden="true">
            <div className="showcase-glow" />
            <div className="showcase-ring showcase-ring-one" />
            <div className="showcase-ring showcase-ring-two" />

            <div className="specimen specimen-back">
              <span className="specimen-tag">Mark / 01</span>
              <div className="orbit-mark">
                <span />
                <span />
                <span />
              </div>
              <span className="specimen-caption">Abstract monogram</span>
            </div>

            <div className="specimen specimen-mid">
              <span className="specimen-tag">Type / 02</span>
              <span className="specimen-word font-display">Lb</span>
              <span className="specimen-caption">Editorial wordmark</span>
            </div>

            <div className="specimen specimen-front">
              <div className="specimen-front-top">
                <span className="live-dot" />
                Concept study
              </div>
              <div className="front-wordmark">
                logobeas<span className="front-reg">®</span>
              </div>
              <div className="specimen-front-bottom">
                <span>Identity system</span>
                <span className="swatches">
                  <i className="swatch swatch-one" />
                  <i className="swatch swatch-two" />
                  <i className="swatch swatch-three" />
                </span>
              </div>
            </div>

            <div className="floating-chip">
              <span className="floating-chip-spark">✦</span>
              Built to be remembered
            </div>
          </div>
          <p className="showcase-note">Concept explorations · logo & identity design</p>
        </Reveal>
      </div>
    </section>
  );
}
