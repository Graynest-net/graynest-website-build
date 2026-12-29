import { ProofStrip } from "@/components/ProofStrip"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Reveal"
import { MagneticButton } from "@/components/MagneticButton"
import { Icon } from "@/components/Icon"
import { ProofBand } from "@/components/ProofBand"
import { BaseeraSection } from "@/components/BaseeraSection"

export default function Home() {
  return (
    <main id="main">
      <Navigation />

      {/* ── Hero ── */}
      <section className="hero-section relative overflow-hidden">
        <div className="grid-12 relative z-10">
          <div className="col-span-full hero-copy mx-auto flex flex-col items-center text-center">
            <h1 className="hero-title">
              <span className="display-line">
                <span className="hero-normal">We build software</span>
              </span>
              <span className="display-line">
                <span className="hero-normal">that ships in weeks<span className="text-[var(--gn-red)]">.</span></span>
              </span>
            </h1>
            <p className="body-lg mt-8 max-w-[54ch] mx-auto">
              GrayNest is a software house. Web and mobile apps, backends, internal tools, with senior engineers and AI at the core. We also make Baseera, an AI kit for SaaS.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mt-10 w-full sm:w-auto">
              <MagneticButton href="/contact" event="cta_project">
                Start a project <Icon name="arrow-right" />
              </MagneticButton>
              <a href="#baseera" className="btn-glass">Meet Baseera</a>
            </div>
          </div>

        </div>
      </section>

      <ProofBand />
      <BaseeraSection />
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
