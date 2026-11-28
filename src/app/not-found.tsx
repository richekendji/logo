import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="hero-aura page-hero-aura" aria-hidden="true" />
      <div className="shell not-found-inner">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          404 — Page not found
        </p>
        <h1 className="page-title">
          This page <em className="font-display">wandered off.</em>
        </h1>
        <p className="page-intro">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you
          back to something useful.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="button button-light">
            Back to home
            <ArrowRight className="button-icon" />
          </Link>
          <Link href="/#packages" className="button button-ghost">
            Explore packages
          </Link>
        </div>
      </div>
    </section>
  );
}
