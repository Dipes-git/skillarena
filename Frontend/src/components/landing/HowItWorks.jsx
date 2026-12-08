import Container from "../layout/Container";

const steps = [
  {
    title: "Create your account",
    text: "Register with your name, username, and email and accept the community code of conduct.",
  },
  {
    title: "Submit one entry per round",
    text: "Pick an open challenge and upload code, written rationale, or design screenshots before the window closes.",
  },
  {
    title: "Review peers and earn points",
    text: "Leave constructive comments, cast limited peer votes, and climb the global leaderboard.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          How SkillArena works
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-base font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
