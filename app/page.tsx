import { ProofStrip } from "@/components/ProofStrip"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Reveal"
import { MagneticButton } from "@/components/MagneticButton"
import { CoreGlow } from "@/components/CoreGlow"
import { Icon } from "@/components/Icon"
import { HeroFilm } from "@/components/HeroFilm"
import { BaseeraSection } from "@/components/BaseeraSection"
import { BaseeraOperations } from "@/components/BaseeraOperations"

export default function Home() {
  return (
    <main id="main">
      <Navigation />

      {/* ── Hero ── */}
      <section className="hero-section hero-with-film relative overflow-hidden">
        <HeroFilm />

        <div className="grid-12 relative z-10">
          <div className="col-span-full lg:col-span-7 hero-copy">
            <p className="micro flex items-center gap-3">
              <CoreGlow size={12} /> AI-FIRST SOFTWARE HOUSE · MAKERS OF BASEERA
            </p>
            <h1 className="hero-title">
              <span className="display-line">
                <span className="hero-normal">We are AI-first.</span>
              </span>
              <span className="display-line">
                <span className="hero-soft">We build software</span>{" "}
                <span className="accent-word hero-thin">that ships in weeks.</span>
              </span>
            </h1>
            <p className="body-lg mt-8 max-w-[54ch]">
              We are an AI-first software house: web and mobile apps, backends and internal tools, built by senior engineers with AI at the core. Our main product is Baseera, an AI SDK for SaaS.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-10">
              <MagneticButton href="/contact" event="cta_project">
                Start a project <Icon name="arrow-right" />
              </MagneticButton>
              <a href="#baseera" className="btn-glass">Meet Baseera</a>
            </div>
          </div>
        </div>
      </section>

      <BaseeraSection />
      <BaseeraOperations />
      <ProofStrip />

      {/* ── CTA ── */}
      <section className="section-padding relative">
        <div className="grid-12">
          <Reveal className="col-span-full">
            <div className="cta-stage" data-theme="dark">
              <div className="cta-stage-copy">
                <h2 className="h2">
                  START WITH
                  <br />
                  <span className="accent-word">a conversation.</span>
                </h2>
                <p className="body-lg">
                  Tell us what you need. We&apos;ll tell you what it takes, and reply within one business day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <MagneticButton href="/contact" event="cta_project">
                    Start a project <Icon name="arrow-right" />
                  </MagneticButton>
                  <a href="mailto:hello@graynest.co" className="btn-glass">
                    <Icon name="mail" /> hello@graynest.co
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
