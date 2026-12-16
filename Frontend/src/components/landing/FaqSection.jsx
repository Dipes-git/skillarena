import Container from "../layout/Container";

const faqs = [
  {
    q: "Can I participate if I focus on frontend UI or technical writing instead of algorithms?",
    a: "Yes. Challenges rotate across Code, Design, Writing, and Photography, and each brief specifies the accepted submission format.",
  },
  {
    q: "How do you stop users from voting for themselves?",
    a: "Every vote is checked on the backend. You cannot vote on your own entry, you cannot cast duplicate votes on the same submission, and flagged entries go to the admin moderation queue.",
  },
  {
    q: "Is SkillArena free to use?",
    a: "Yes. SkillArena is a free academic platform built for computer science students and junior developers.",
  },
];

export default function FaqSection() {
  return (
    <section className="border-t border-line bg-surface py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] font-bold leading-[1.25] text-ink">Common questions</h2>
          </div>

          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-base font-semibold text-ink">
                  <span>{item.q}</span>
                  <span className="tabular-mono text-muted transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-sm leading-[1.6] text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
