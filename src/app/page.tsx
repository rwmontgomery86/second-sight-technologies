import { Arrow } from "@/components/Arrow";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { OpticalMark } from "@/components/OpticalMark";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { capabilities, processSteps } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    knowsAbout: [
      "Web application development",
      "iOS application development",
      "Internal business tools",
      "Small business websites",
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" className={styles.page}>
        <div id="top" />
        <Hero />

        <section className="work-section section" id="work" aria-labelledby="work-title">
          <Reveal className="section-heading section-heading--work">
            <div>
              <p className="eyebrow">SELECTED WORK / 2025–2026</p>
              <h2 id="work-title">Useful software, in focus.</h2>
            </div>
            <p>
              Different industries, different constraints, one throughline: make the work easier to see and easier to do.
            </p>
          </Reveal>
          <Reveal>
            <ProjectShowcase />
          </Reveal>
        </section>

        <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="capabilities-intro">
            <p className="eyebrow eyebrow--light">CAPABILITIES / FOUR FIELDS</p>
            <h2 id="capabilities-title">From first sketch to something people can use.</h2>
            <p>
              Strategy, interface design, and engineering stay in the same room. Fewer handoffs, clearer decisions, more coherent products.
            </p>
          </div>
          <div className="capability-list" role="list">
            {capabilities.map((capability) => (
              <Reveal className="capability-row" key={capability.number}>
                <article role="listitem">
                  <span>{capability.number}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <span className="capability-row__target" aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="process-section section" id="process" aria-labelledby="process-title">
          <Reveal className="section-heading section-heading--process">
            <div>
              <p className="eyebrow">PROCESS / THREE PASSES</p>
              <h2 id="process-title">Clarity is part of the build.</h2>
            </div>
            <div className="section-heading__target" aria-hidden="true">
              <span />
              <span />
            </div>
          </Reveal>
          <div className="process-list">
            {processSteps.map((step) => (
              <Reveal className="process-step" key={step.number}>
                <article>
                  <span className="process-step__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-section__grid" aria-hidden="true" />
          <Reveal className="about-section__content">
            <p className="eyebrow">SECOND SIGHT / STUDIO NOTE</p>
            <h2 id="about-title">
              Good tools make the next move feel obvious.
            </h2>
            <div className="about-section__copy">
              <p>
                Second Sight Technologies is an independent studio for practical digital products. We work where a good interface can untangle a real process, open a new service, or give a small team back some time.
              </p>
              <p>
                The goal is not software for its own sake. It is a clear, durable thing that earns its place in someone’s day.
              </p>
            </div>
            <a className="text-link" href="#contact">
              Bring us the fuzzy beginning <Arrow />
            </a>
          </Reveal>
          <div className="about-orbit" aria-hidden="true">
            <span className="about-orbit__ring about-orbit__ring--one" />
            <span className="about-orbit__ring about-orbit__ring--two" />
            <span className="about-orbit__cross about-orbit__cross--x" />
            <span className="about-orbit__cross about-orbit__cross--y" />
            <strong>02</strong>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="eyebrow eyebrow--light">NEW PROJECT / OPEN CHANNEL</p>
            <h2 id="contact-title">What can you see from here?</h2>
            <p>
              A rough idea is enough to start. Tell us what is not working, what you want to make possible, or what keeps ending up on the someday list.
            </p>
            <div className="contact-intro__direct">
              <span>Prefer email?</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">
          <OpticalMark className="footer-mark" />
          <span>Second Sight Technologies</span>
        </a>
        <p>Web apps · iOS apps · Useful things</p>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <span>© {new Date().getFullYear()} SST</span>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
