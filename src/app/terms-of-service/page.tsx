import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply to logo design and brand identity services provided by Logobeas.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      intro="These terms govern your use of logobeas.it and the design services provided by Logobeas."
    >
      <p className="legal-note">
        This is an editable template. Replace every bracketed placeholder and review the terms
        with a qualified legal professional before publishing.
      </p>

      <h2>1. Agreement</h2>
      <p>
        By using this website or ordering services from Logobeas, you agree to these Terms of
        Service. If you are ordering on behalf of a business, you confirm that you have
        authority to bind that business. If you do not agree, please do not use the site or
        services.
      </p>

      <h2>2. Services</h2>
      <p>
        Logobeas provides custom logo design and related brand identity services. The scope of
        each package is described on the website at the time of purchase. Any additional work
        outside the selected package will be quoted separately and confirmed in writing before
        it begins.
      </p>

      <h2>3. Orders and payment</h2>
      <p>
        Orders are placed by selecting a package and completing payment through the linked
        third-party payment provider. Prices are shown in US dollars and are payable in advance
        unless agreed otherwise. Work begins after payment is confirmed and the required brand
        information has been received. Payment providers may apply their own terms and fees.{" "}
        <span className="placeholder-inline">[INSERT PAYMENT PROVIDER(S)]</span>
      </p>

      <h2>4. Your responsibilities</h2>
      <p>To help us deliver your project, you agree to:</p>
      <ul>
        <li>Provide accurate and complete project information and brand assets;</li>
        <li>Respond to questions and feedback requests within a reasonable time;</li>
        <li>
          Confirm that you have the right to use any names, text, images, fonts, or other
          materials you provide to us;
        </li>
        <li>Review and approve deliverables promptly; and</li>
        <li>Use the delivered designs lawfully and in accordance with these terms.</li>
      </ul>

      <h2>5. Revisions and approvals</h2>
      <p>
        Each package includes a limited number of revision rounds as described on the website.
        A revision round is one consolidated set of feedback applied to the selected concept.
        Additional rounds or new directions may be quoted separately. Once you approve a final
        design, further changes may be treated as a new project.
      </p>

      <h2>6. Delivery</h2>
      <p>
        Final files are delivered electronically. A target delivery date is confirmed before
        work begins and depends on the package, the completeness of your brief, and the speed
        of your feedback. We are not responsible for delays caused by missing information or
        late responses.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        Upon full payment, you receive the agreed usage rights to the final logo design
        delivered for your project. Logobeas retains ownership of preliminary concepts, working
        files, and any unused directions. Unless you request otherwise in writing, Logobeas may
        display the completed work in its portfolio and promotional materials.{" "}
        <span className="placeholder-inline">
          [EDIT: confirm the exact rights transferred and portfolio-use terms]
        </span>
      </p>
      <p>
        You are responsible for checking that your business name and logo are available and do
        not infringe the rights of others. Logobeas does not provide trademark searches or legal
        clearance unless expressly agreed in writing.
      </p>

      <h2>8. Client materials</h2>
      <p>
        You retain ownership of materials you provide. By submitting them, you grant Logobeas a
        limited licence to use them for the purpose of delivering your project. You are
        responsible for ensuring that these materials do not violate any third-party rights.
      </p>

      <h2>9. Refunds and cancellation</h2>
      <p>
        Refunds and cancellations are governed by our{" "}
        <Link href="/refund-policy">Refund Policy</Link>. Because logo design is custom work,
        certain fees may be non-refundable once work has begun or files have been delivered.
      </p>

      <h2>10. Acceptable use</h2>
      <p>
        You agree not to use this website or our services for unlawful purposes, to submit
        infringing or harmful content, to attempt to disrupt the website, or to misrepresent
        your identity or authority. We may decline or end a project where necessary to comply
        with the law or protect our rights or those of others.
      </p>

      <h2>11. Disclaimers</h2>
      <p>
        Design services are provided with reasonable skill and care. To the extent permitted by
        law, the website and services are provided without additional warranties, including any
        implied warranty of merchantability, fitness for a particular purpose, or
        non-infringement. We do not guarantee any particular commercial outcome, trademark
        registration, or that a design is unique worldwide.
      </p>

      <h2>12. Limitation of liability</h2>
      <p>
        To the extent permitted by law, Logobeas will not be liable for indirect, incidental,
        special, or consequential losses, or for lost profits, revenue, or data.{" "}
        <span className="placeholder-inline">[INSERT LIABILITY CAP OR TERMS]</span> Nothing in
        these terms limits liability that cannot lawfully be limited.
      </p>

      <h2>13. Privacy</h2>
      <p>
        Our handling of personal information is described in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>14. Governing law</h2>
      <p>
        These terms are governed by the laws of{" "}
        <span className="placeholder-inline">{site.jurisdiction}</span>, and any disputes will
        be subject to the courts of that jurisdiction, without affecting any mandatory consumer
        rights you may have.{" "}
        <span className="placeholder-inline">[EDIT: confirm jurisdiction and venue]</span>
      </p>

      <h2>15. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The version in effect when you place an
        order applies to that order. Continued use of the website after an update means you
        accept the revised terms.
      </p>

      <h2>16. Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <span className="placeholder-inline">{site.email}</span> or use our{" "}
        <Link href="/contact">contact page</Link>. Business details:{" "}
        <span className="placeholder-inline">{site.legalName}</span>,{" "}
        <span className="placeholder-inline">{site.address}</span>.
      </p>
    </LegalPage>
  );
}
