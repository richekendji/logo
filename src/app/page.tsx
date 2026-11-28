import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { CallToAction } from "@/components/home/CallToAction";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Pricing } from "@/components/home/Pricing";
import { Process } from "@/components/home/Process";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  areaServed: "Worldwide",
  serviceType: ["Logo design", "Brand identity", "Brand guidelines"],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Marquee />
      <Pricing />
      <About />
      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
