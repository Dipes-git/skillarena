import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

const sections = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By registering an account or participating in SkillArena challenges, you agree to comply with these Terms and Conditions and any challenge-specific rules published by platform administrators.",
  },
  {
    num: "02",
    title: "Account Integrity and Conduct",
    body: "Each participant may maintain one active account. Creating duplicate accounts to submit multiple entries per challenge or to influence peer-voting outcomes is prohibited.",
  },
  {
    num: "03",
    title: "Original Work and Submissions",
    body: "All code snippets, written rationale, and uploaded visual assets must be your original work. Unattributed template reuse, plagiarized code, or unsafe file uploads will be removed by moderators.",
  },
  {
    num: "04",
    title: "Fair Peer Evaluation",
    body: "Peer evaluation relies on honest community review. Self-voting, duplicate voting, automated voting, and coordinated voting rings are blocked by platform controls and subject to review.",
  },
  {
    num: "05",
    title: "Reporting and Moderation",
    body: "Members may report submissions or comments that violate community rules. Administrators review flagged content and record actions taken, including dismissals, removals, or suspensions.",
  },
  {
    num: "06",
    title: "Academic Project Notice",
    body: "SkillArena is an academic web development project built to demonstrate structured challenge lifecycles, role-based access control, and peer evaluation.",
  },
];

export default function Terms() {
  return (
    <div className="bg-page">
      <section className="border-b border-line bg-hero-tint py-10 sm:py-12">
        <Container className="max-w-3xl">
          <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-muted">
            Rules for challenge participation, original submissions, peer voting, and moderation on
            SkillArena.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container className="max-w-3xl">
          <ol className="divide-y divide-line overflow-hidden rounded-[10px] border border-line bg-surface">
            {sections.map((section) => (
              <li key={section.num} className="grid gap-2 px-6 py-5 sm:grid-cols-12 sm:gap-4">
                <span className="tabular-mono text-xs font-semibold text-accent sm:col-span-1 sm:pt-0.5">
                  {section.num}
                </span>
                <div className="sm:col-span-11">
                  <h2 className="text-base font-bold text-ink">{section.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{section.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/register">
              Back to Registration
            </Button>
            <Button as={Link} to="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
