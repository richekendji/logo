import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Choose your package",
    copy: "Compare the four packages and choose the scope that matches where your brand is today. Not sure? Tell us about the project and we'll point you in the right direction.",
  },
  {
    number: "02",
    title: "Share your brand requirements",
    copy: "Send your brand name, what you do, your audience, and any styles you're drawn to. We confirm the brief, the deliverables, and a clear timeline before work begins.",
  },
  {
    number: "03",
    title: "Receive your logo design",
    copy: "Review your concepts, share consolidated feedback, and receive your final logo files — organized and ready for print, web, and social.",
  },
];

export function Process() {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="process-title"
            eyebrow="Our process"
            title={
              <>
                From first brief to
                <br />
                <em className="font-display">final files.</em>
              </>
            }
            description="A simple, transparent process designed to keep your project moving without the guesswork."
          />
        </Reveal>

        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <article className="process-card">
                <div className="process-top">
                  <span className="process-number">{step.number}</span>
                  <span className="process-line" aria-hidden="true" />
                </div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-copy">{step.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
