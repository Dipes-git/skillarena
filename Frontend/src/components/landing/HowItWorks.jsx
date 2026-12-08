import Container from "../layout/Container";

const steps = [
  {
    number: "01",
    title: "Prompt drops daily",
    text: "A new challenge opens with concrete technical requirements and downloadable PDF specification documents.",
  },
  {
    number: "02",
    title: "Submit before cutoff",
    text: "Upload your visual solution, paste keyboard-accessible code, or draft technical documentation.",
  },
  {
    number: "03",
    title: "Blind community voting",
    text: "Every participant receives 3 votes. Creators cannot vote for their own work, preventing artificial vote inflation.",
  },
  {
    number: "04",
    title: "Automatic title resolution",
    text: "Rankings calculate at round close. First place takes the category title and climbs the global leaderboard.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-slate-50 py-14 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900">How the daily round works</h2>
          <p className="mt-1 text-sm text-slate-600">
            A clean, four-step cadence designed to reward deliberate practice and peer review.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <span className="text-xs font-semibold text-brand-600">{step.number}</span>
              <h3 className="mt-2 text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
