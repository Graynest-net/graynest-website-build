import { Reveal } from "@/components/Reveal"
import Link from "next/link"

// Source: Linear project "Immersive mode" (GNA team). Baseera is pre-release: no customers, no metrics.
const STEPS = [
  {
    title: "Knows the record",
    body: "Fields, checks and finish action declared per record.",
  },
  {
    title: "Checks continuously",
    body: "Checks re-run on every change: blocking, warning, info. Code for rules, AI for the rest.",
  },
  {
    title: "Speaks up only when it matters",
    body: "Notices only when the user is idle. Blocking first, one at a time.",
  },
  {
    title: "Fixes in place",
    body: "Focuses the field in your form, prefills a draft. User approves or rejects.",
  },
  {
    title: "Guards the finish",
    body: "Finish blocked while issues are open. Override needs a reason, enforced server-side.",
  },
  {
    title: "Leaves a trail",
    body: "Every flag, fix, approval and override is recorded.",
  },
] as const

const CODE = `useBaseeraImmersive({
  entity: { type: "invoice", ref: id, title },
  fields,   // customer, due date, tax ID, total
  checks,   // missing tax ID: blocking
  finish,   // send invoice
})`

export function BaseeraSection() {
  return (
    <section id="baseera" data-theme="light" className="section-padding relative bg-white text-[#16161a]">
      <div className="grid-12">
        <Reveal className="col-span-full">
          <div className="flex items-center justify-between border-t-2 border-current pt-3 text-sm font-medium">
            <span className="flex items-center gap-3">
              <img src="/brand/baseera-mark-light.png" alt="" width={28} height={28} className="h-7 w-7" />
              Baseera.dev
            </span>
            <span className="text-[var(--gn-text-2)]">Early access</span>
          </div>
        </Reveal>

        <Reveal className="col-span-full md:col-span-7 mt-10">
          <h2 className="max-w-[16ch] text-[clamp(34px,4.8vw,76px)] font-bold leading-[0.98] tracking-[-0.04em]">
            No record gets finished with a known mistake<span className="text-[var(--gn-red)]">.</span>
          </h2>
          <p className="body-lg mt-8">
            Baseera (بصيرة, &ldquo;insight&rdquo;) is our AI kit for SaaS. It checks the record your user is editing, fixes it in your form, and guards the finish.
          </p>
        </Reveal>

        <Reveal className="col-span-full md:col-span-5 mt-10" delay={0.1}>
          <img
            src="/brand/baseera-sdk-widget.png"
            alt="The Baseera SDK widget inside a host app: 3 issues to fix, showing a possible conflict between a patient's usual eating and their recorded condition, with Next issue, Show and Finish actions"
            width={560}
            height={640}
            className="mx-auto w-full max-w-[460px] h-auto"
          />
        </Reveal>

        <div className="col-span-full mt-12 md:mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <div className="border-t border-current pt-3">
                <p className="text-4xl font-bold tracking-[-0.04em]">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-bold leading-tight">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[var(--gn-text-2)]">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="col-span-full md:col-span-6 mt-12 md:mt-16">
          <pre className="overflow-x-auto border border-[var(--gn-line-2)] bg-[var(--gn-ink-950)] p-4 text-[12.5px] leading-[1.7] text-[var(--gn-text-2)]">
            <code>{CODE}</code>
          </pre>
          <p className="mt-3 text-xs text-[var(--gn-text-3)]">API preview. Arabic first, right to left, English second.</p>
        </Reveal>

        <Reveal className="col-span-full md:col-span-5 md:col-start-8 mt-12 md:mt-16 self-center">
          <p className="text-sm text-[var(--gn-text-2)]">In development. Early access is open to a small group of teams.</p>
          <Link
            href="/contact"
            data-event="cta_baseera"
            className="mt-6 inline-block border-b-2 border-[var(--gn-red)] pb-1 text-lg font-bold"
          >
            Join early access &rarr;
          </Link>
          <p className="mt-6 text-sm text-[var(--gn-text-2)]">
            Baseera Operations is a separate preview for farms and factories, started with a 6-week pilot.{" "}
            <a href="https://baseera.dev/en/operations" target="_blank" rel="noopener" data-event="cta_baseera_ops" className="underline underline-offset-4">See the walkthrough</a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
