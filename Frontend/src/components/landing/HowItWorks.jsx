import Container from "../layout/Container";

const steps = [
  {
    number: "01",
    title: "Pick an open brief",
    text: "Read the technical constraints, difficulty, and point value before the 24-hour window closes.",
  },
  {
    number: "02",
    title: "Submit one entry",
    text: "Paste a code snippet, write your technical rationale, or attach a visual output. Once voting opens, entries lock.",
  },
  {
    number: "03",
    title: "Review peers and cast 3 votes",
    text: "Leave constructive comments on other submissions and vote for up to 3 entries. Self-voting and duplicate votes are blocked at the API level.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-y border-line bg-surface py-16">
      <Container>
        <h2 className="text-[28px] font-bold leading-[1.25] text-ink">How a round runs</h2>

        <ol className="mt-8 divide-y divide-line border-t border-line">
          {steps.map((step) => (
            <li
              key={step.number}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="tabular-mono text-sm font-semibold text-muted sm:col-span-2">
                {step.number}
              </span>
              <h3 className="text-[20px] font-semibold leading-[1.35] text-ink sm:col-span-4">
                {step.title}
              </h3>
              <p className="text-base leading-[1.6] text-muted sm:col-span-6">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
