import Container from "../layout/Container";

export default function ProblemSection() {
  return (
    <section className="border-y border-line bg-surface py-12 sm:py-16">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-[28px] font-bold leading-[1.25] text-ink">
              Automated tests only check if your code compiles.
            </h2>
          </div>

          <div className="space-y-4 text-base leading-[1.6] text-muted lg:col-span-7">
            <p>
              Unit tests cannot tell you whether your interface is readable, your database schema
              holds up, or your code is easy to maintain. Most practice sites trap you in isolated
              algorithm puzzles with no human review.
            </p>
            <p>
              SkillArena puts your actual work in front of other developers who read it, question
              your trade-offs, and evaluate it under clear rules.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
