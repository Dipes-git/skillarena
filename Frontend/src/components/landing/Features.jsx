import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Curated challenges",
    description:
      "Structured tasks across design, code, writing, and photography with clear difficulty levels and rules.",
  },
  {
    title: "Multi-format submissions",
    description:
      "Submit source code snippets, written explanations, or validated visual outputs in one place.",
  },
  {
    title: "Fair peer voting",
    description:
      "Community evaluation protected against self-voting, duplicate votes, and automated vote spam.",
  },
  {
    title: "Transparent scoring",
    description:
      "Deterministic placement points, category title defenses, and moderation queues maintain quality.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Built for practical skill evaluation
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Every part of SkillArena focuses on real deliverables, qualitative feedback, and accountable review.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
