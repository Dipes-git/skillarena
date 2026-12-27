import Container from "../layout/Container";

const steps = [
  {
    number: "01",
    title: "Pick an open brief",
    text: "Read the technical constraints, difficulty, and point value before the 24-hour submission window closes.",
  },
  {
    number: "02",
    title: "Submit one original entry",
    text: "Upload your deliverable file, paste a code excerpt, or share written rationale. Once voting opens, entries lock.",
  },
  {
    number: "03",
    title: "Review peers and cast 3 votes",
    text: "Evaluate anonymous entries on execution and clarity. Self-voting and duplicate votes are blocked at the API level.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-[28px] font-bold leading-[1.25] text-ink sm:text-[34px]">
              How a round runs
            </h2>
            <p className="mt-2 max-w-xl text-base text-muted">
              A predictable three-step cadence built for focused daily practice instead of open-ended
              deadlines.
            </p>

            <ol className="mt-8 divide-y divide-line border-y border-line">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="tabular-mono text-sm font-semibold text-accent sm:col-span-2">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="overflow-hidden rounded-[10px] border border-line bg-page lg:col-span-5">
            <img
              src="/gallery/arena-review.jpg"
              alt="Two designers reviewing a web layout prototype together in a sunlit studio"
              width="900"
              height="600"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full border-b border-line bg-hero-tint object-cover"
            />
            <figcaption className="flex items-center justify-between gap-4 px-5 py-4 text-xs text-muted">
              <span className="font-semibold text-ink">Peer Critique Round</span>
              <span className="tabular-mono">Anonymous author scoring</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
