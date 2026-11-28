import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "How refunds and cancellations are handled for custom logo design projects at Logobeas.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund Policy"
      intro="Logo design is custom work. This policy explains when a refund may be available and how to request one."
    >
      <p className="legal-note">
        This is an editable template. Replace every bracketed placeholder and align the terms
        with your actual studio policy and local consumer law before publishing.
      </p>

      <h2>1. Custom work</h2>
      <p>
        Every logo is created specifically for your business. Because of the time and creative
        work involved, refunds are reviewed case by case and are subject to the terms below.
        Nothing in this policy limits any mandatory rights you may have under applicable
        consumer protection law.
      </p>

      <h2>2. Before work begins</h2>
      <p>
        If you cancel before design work has started, you may be eligible for a refund of the
        amount paid, less any payment processing fees already incurred.{" "}
        <span className="placeholder-inline">[INSERT EXACT CANCELLATION TERMS]</span>
      </p>

      <h2>3. After work begins</h2>
      <p>
        Once concept development has started, the project fee compensates time and creative
        work already performed. Partial refunds may be considered depending on the stage of the
        project.{" "}
        <span className="placeholder-inline">
          [INSERT PARTIAL REFUND RULES AND ANY PERCENTAGES]
        </span>
      </p>

      <h2>4. Delivered final files</h2>
      <p>
        Payments for projects where final logo files have been delivered and approved are
        generally non-refundable. If a delivered file is defective, incomplete, or does not
        match the approved design, contact us and we will correct the issue promptly.
      </p>

      <h2>5. Concepts and unused directions</h2>
      <p>
        Preliminary concepts remain the property of Logobeas unless otherwise agreed. Unused
        directions do not create a right to a refund where the agreed scope has been delivered.
      </p>

      <h2>6. How to request a refund</h2>
      <p>
        To request a refund, email{" "}
        <span className="placeholder-inline">{site.email}</span> with your name, order details,
        and the reason for your request. We will review it and respond within a reasonable time.{" "}
        <span className="placeholder-inline">[INSERT REFUND REQUEST PROCESS]</span>
      </p>

      <h2>7. Processing time</h2>
      <p>
        Approved refunds are returned using the original payment method where possible. The
        time it takes for funds to appear depends on the payment provider and your bank.{" "}
        <span className="placeholder-inline">[INSERT PROCESSING TIME]</span>
      </p>

      <h2>8. Chargebacks</h2>
      <p>
        If you have a concern about a payment, please contact us first so we can try to resolve
        it. Initiating a chargeback without contacting us may delay a resolution and may affect
        future work.
      </p>

      <h2>9. Statutory rights</h2>
      <p>
        This policy does not exclude or limit rights that cannot be excluded or limited by law.
        Where mandatory consumer law applies, those rights prevail over any conflicting term.{" "}
        <span className="placeholder-inline">[EDIT: confirm local consumer-law requirements]</span>
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <span className="placeholder-inline">{site.email}</span> or use our{" "}
        <Link href="/contact">contact page</Link>. You can also read our{" "}
        <Link href="/terms-of-service">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
