import { Reveal } from "@/components/Reveal"

// Source: "Baseera Operations" Jericho pilot deck. Baseera Operations is in preview; every example is illustrative.
const LOOP = [
  { title: "Senses", body: "Reads live records from sensors and the systems your team already uses." },
  { title: "Decides", body: "Tests feasible plans in simulation, against your real limits, before anything moves." },
  { title: "Acts", body: "Sends the approved plan to people, systems and machines." },
  { title: "Checks", body: "Compares progress with the simulation, then verifies the result." },
] as const

const LEVELS = [
  { title: "Advise", body: "It suggests. You act." },
  { title: "Guarded", body: "It acts. You can stop it." },
  { title: "Auto", body: "It acts, then reports." },
] as const

const PARTS = [
  ["Ontology", "Knows your business. Every action carries a contract with its limits."],
  ["Connect", "Sensors, pumps and controllers. ERP, WhatsApp, SMS and email."],
  ["Observatory", "Live state and full history, ready to replay."],
  ["Engine", "Decides. Solvers plan, simulation tests, the ledger records."],
  ["Studio", "Where your team steers: a live map and decision cards to approve, change or reject."],
  ["Edge", "Runs on site, offline. Planned."],
] as const

const BASEERA_OPS_URL = "https://baseera.dev/en/operations"
const SRC = "/media/baseera.operations"

export function BaseeraOperations() {
  return (
    <section id="baseera-operations" className="section-padding relative border-t border-[var(--gn-line)]">
      <div className="grid-12">
        <Reveal className="col-span-full md:col-span-7">
          <p className="micro mb-6">BASEERA OPERATIONS · PREVIEW</p>
          <h2 className="max-w-[18ch] text-[clamp(34px,4.8vw,76px)] font-bold leading-[0.98] tracking-[-0.04em]">
            Routine decisions made, then checked<span className="text-[var(--gn-red)]">.</span>
          </h2>
        </Reveal>
        <Reveal className="col-span-full md:col-span-5 md:self-end mt-6 md:mt-0" delay={0.08}>
          <p className="body-lg">
            Baseera Operations makes the routine decisions of a farm or a factory, and checks that every one worked.
            Its agents sense, decide, act and verify, inside the limits you set.
          </p>
        </Reveal>

        <Reveal className="col-span-full mt-10" delay={0.1}>
          <div className="process-film">
            <video
              className="process-film-media"
              poster={`${SRC}.poster.jpg`}
              controls
              playsInline
              preload="none"
              aria-label="Baseera Operations walkthrough with voiceover, about two minutes"
            >
              <source src={`${SRC}.720p.mp4`} type="video/mp4" media="(max-width: 1279px)" />
              <source src={`${SRC}.1080p.mp4`} type="video/mp4" />
            </video>
          </div>
        </Reveal>

        <div className="col-span-full mt-12 md:mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {LOOP.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <div className="border-t border-current pt-3">
                <p className="text-4xl font-bold tracking-[-0.04em]">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-bold leading-tight">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[var(--gn-text-2)]">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="col-span-full md:col-span-5 mt-12 md:mt-16">
          <h3 className="text-2xl font-bold tracking-[-0.03em]">You choose how far it acts.</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--gn-text-2)]">
            Set the level for each kind of decision. New decisions start in shadow mode, money and shifts always wait
            for a person, and every decision is recorded and can be replayed.
          </p>
          <ul className="mt-6 grid gap-4">
            {LEVELS.map((level) => (
              <li key={level.title} className="border-t border-current pt-3">
                <span className="font-bold">{level.title}</span>
                <span className="text-[var(--gn-text-2)]"> · {level.body}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="col-span-full md:col-span-6 md:col-start-7 mt-12 md:mt-16" delay={0.08}>
          <h3 className="text-2xl font-bold tracking-[-0.03em]">Six parts, one loop.</h3>
          <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {PARTS.map(([name, body]) => (
              <div key={name} className="border-t border-current pt-3">
                <dt className="font-bold">{name}</dt>
                <dd className="mt-1 text-[14px] leading-relaxed text-[var(--gn-text-2)]">{body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="col-span-full mt-12 md:mt-16">
          <p className="text-sm text-[var(--gn-text-2)]">
            In preview. Every example is illustrative. Pilots run six weeks on one workflow you choose, measured against
            your own baseline.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={BASEERA_OPS_URL}
              target="_blank"
              rel="noopener"
              data-event="cta_baseera_ops"
              className="inline-block border-b-2 border-[var(--gn-red)] pb-1 text-lg font-bold"
            >
              See the live walkthrough on baseera.dev &rarr;
            </a>
            <a href="/contact" data-event="cta_baseera_pilot" className="inline-block pb-1 text-lg font-bold underline-offset-4 hover:underline">
              Ask about a pilot
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
