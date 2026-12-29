const FACTS = [
  {
    title: "Senior engineers",
    body: "Built software for Nokia, Red Hat and 11+ startups, as individuals.",
  },
  {
    title: "We stay on",
    body: "MVP in weeks. No handoff at launch; we own it until it works.",
  },
  {
    title: "Built in Palestine",
    body: "A local team, on purpose. We build in Arabic and English.",
  },
]

/** Three binding claims from PRODUCT.md. Team experience, never GrayNest client work. */
export function ProofBand() {
  return (
    <section aria-label="Why GrayNest" className="border-t border-[var(--gn-line)]">
      <div className="grid-12">
        <dl className="col-span-full grid md:grid-cols-3">
          {FACTS.map((f, i) => (
            <div
              key={f.title}
              className={`py-8 md:py-10 md:px-8 border-[var(--gn-line)] ${i > 0 ? "border-t md:border-t-0 md:border-l" : "md:pl-0"}`}
            >
              <dt className="h3">{f.title}</dt>
              <dd className="body mt-3 max-w-[34ch] text-[var(--gn-text-2)]">{f.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
