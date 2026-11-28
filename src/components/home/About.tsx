import { Layers, Pen, Sparkle } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const principles = [
  {
    icon: Sparkle,
    title: "Clarity first",
    copy: "A mark should communicate before it decorates. We start with the idea, then shape the visual.",
  },
  {
    icon: Pen,
    title: "Made, not templated",
    copy: "Every logo is explored from scratch around your business — never pulled from a recycled template.",
  },
  {
    icon: Layers,
    title: "Ready for the real world",
    copy: "Your identity is designed to work across print, web, social, and everything your brand touches.",
  },
];

export function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <Reveal className="about-intro">
          <SectionHeading
            id="about-title"
            eyebrow="About Logobeas"
            title={
              <>
                Creative Design.
                <br />
                <em className="font-display">Meaningful Brands.</em>
              </>
            }
          />
          <div className="about-mark" aria-hidden="true">
            <span className="about-mark-inner" />
          </div>
        </Reveal>

        <div className="about-body">
          <Reveal>
            <p className="about-lead">
              Logobeas is a creative studio offering professional logo design and branding
              services for businesses that care how they are remembered.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <p className="about-text">
              We work with founders, small teams, and independent businesses to turn what
              makes them different into a visual identity that feels clear, confident, and
              unmistakably theirs. Every project begins with listening — to your story, your
              audience, and the way your brand needs to show up.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <p className="about-text">
              The result is considered design: a mark with meaning, supported by the files and
              variations you need to use it well.
            </p>
          </Reveal>

          <div className="principles">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title} delay={200 + index * 70}>
                  <div className="principle-card">
                    <span className="principle-icon">
                      <Icon />
                    </span>
                    <div>
                      <h3>{principle.title}</h3>
                      <p>{principle.copy}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
