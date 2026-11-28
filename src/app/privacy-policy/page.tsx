import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Logobeas collects, uses, and protects personal information submitted through logobeas.it and during logo design projects.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains what personal information Logobeas collects, why we collect it, and the choices you have."
    >
      <p className="legal-note">
        This is an editable template. Replace every bracketed placeholder and review the
        policy with a qualified legal professional before publishing.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Logobeas (&quot;Logobeas&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
        provides logo design and brand identity services through{" "}
        <span className="placeholder-inline">{site.domain}</span>. Our registered business
        details are:
      </p>
      <ul>
        <li>
          Legal name: <span className="placeholder-inline">{site.legalName}</span>
        </li>
        <li>
          Business address: <span className="placeholder-inline">{site.address}</span>
        </li>
        <li>
          Registration / VAT number:{" "}
          <span className="placeholder-inline">{site.registration}</span>
        </li>
        <li>
          Contact email: <span className="placeholder-inline">{site.email}</span>
        </li>
      </ul>
      <p>
        For the purposes of applicable data protection law, Logobeas is the controller of the
        personal information described in this policy.
      </p>

      <h2>2. Information we collect</h2>
      <p>We collect information in the following ways:</p>
      <ul>
        <li>
          <strong>Information you provide.</strong> When you contact us or order a project, you
          may share your name, email address, business name, project requirements, feedback,
          approvals, and any files or references you choose to send.
        </li>
        <li>
          <strong>Payment information.</strong> Payments are processed by a third-party payment
          provider. We do not store complete card or bank details on this website. Billing
          details are handled by the provider under its own privacy policy.{" "}
          <span className="placeholder-inline">[INSERT PAYMENT PROVIDER(S)]</span>
        </li>
        <li>
          <strong>Technical information.</strong> Our hosting and infrastructure providers may
          process basic technical data such as IP address, browser type, referring pages, and
          request logs in order to serve and protect the website.{" "}
          <span className="placeholder-inline">[INSERT HOSTING PROVIDER DETAILS]</span>
        </li>
        <li>
          <strong>Cookies and analytics.</strong> This website does not use advertising or
          tracking cookies by default. If analytics or cookie-based tools are added, this
          section must be updated and any required consent collected.{" "}
          <span className="placeholder-inline">[INSERT COOKIE / ANALYTICS DETAILS]</span>
        </li>
      </ul>

      <h2>3. How we use information</h2>
      <p>We use personal information to:</p>
      <ul>
        <li>Respond to enquiries and provide quotes or project information;</li>
        <li>Prepare, manage, and deliver logo design and branding services;</li>
        <li>Process payments and maintain basic business records;</li>
        <li>Communicate about a project, including feedback and approvals;</li>
        <li>Protect the website, prevent abuse, and comply with legal obligations;</li>
        <li>
          Improve our services and, where permitted, share relevant studio updates. You can opt
          out of marketing messages at any time.
        </li>
      </ul>

      <h2>4. Legal bases for processing</h2>
      <p>
        Where the General Data Protection Regulation (GDPR) or similar law applies, we rely on
        the following legal bases: performance of a contract or steps taken at your request;
        our legitimate interests in operating and improving our studio; compliance with legal
        obligations; and, where required, your consent.
      </p>

      <h2>5. Sharing information</h2>
      <p>
        We do not sell personal information. We may share it with service providers that help
        us operate the website and deliver projects, such as hosting, email, file storage, and
        payment processing providers, and with professional advisers or authorities where
        required by law. Providers are expected to process information only as necessary for
        their services.
      </p>
      <p>
        Payment providers:{" "}
        <span className="placeholder-inline">[INSERT PAYMENT PROVIDER(S)]</span>. Email and file
        storage providers:{" "}
        <span className="placeholder-inline">[INSERT EMAIL / STORAGE PROVIDERS]</span>.
      </p>

      <h2>6. International transfers</h2>
      <p>
        Some service providers may process information outside your country. Where this
        happens, we rely on appropriate safeguards required by applicable law.{" "}
        <span className="placeholder-inline">[INSERT TRANSFER SAFEGUARDS / DETAILS]</span>
      </p>

      <h2>7. Retention</h2>
      <p>
        We keep personal information only as long as needed for the purposes described above,
        including delivering a project, maintaining business and tax records, and resolving
        disputes.{" "}
        <span className="placeholder-inline">[INSERT RETENTION PERIODS]</span>
      </p>

      <h2>8. Your rights</h2>
      <p>
        Depending on your location, you may have the right to access, correct, delete, restrict,
        or object to the processing of your personal information, to receive a portable copy,
        and to withdraw consent where processing is based on consent. You may also have the
        right to complain to a data protection authority.{" "}
        <span className="placeholder-inline">[INSERT SUPERVISORY AUTHORITY]</span>.
      </p>
      <p>
        To exercise a right, contact us at{" "}
        <span className="placeholder-inline">{site.email}</span>. We may need to verify your
        identity before responding.
      </p>

      <h2>9. Children</h2>
      <p>
        Our services are intended for businesses and adults. This website is not directed to
        children, and we do not knowingly collect personal information from children. If you
        believe a child has provided information, please contact us so we can remove it.
      </p>

      <h2>10. Security</h2>
      <p>
        We take reasonable technical and organizational measures to protect personal
        information. No method of transmission or storage is completely secure, so we cannot
        guarantee absolute security.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The revised version will be posted on this
        page with a new effective date. Material changes may also be communicated by email
        where appropriate.
      </p>

      <h2>12. Contact</h2>
      <p>
        For privacy questions or requests, email{" "}
        <span className="placeholder-inline">{site.email}</span> or use our{" "}
        <Link href="/contact">contact page</Link>. Business details:{" "}
        <span className="placeholder-inline">{site.legalName}</span>,{" "}
        <span className="placeholder-inline">{site.address}</span>.
      </p>
    </LegalPage>
  );
}
