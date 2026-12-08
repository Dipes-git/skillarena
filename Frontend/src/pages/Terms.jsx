import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By registering an account or participating in SkillArena challenges, you agree to comply with these Terms and Conditions and any challenge-specific guidelines published by platform administrators.",
  },
  {
    title: "2. Account Integrity & Conduct",
    body: "Each participant may maintain one active account. Creating duplicate accounts to submit multiple entries per challenge or to manipulate peer-voting outcomes is strictly prohibited.",
  },
  {
    title: "3. Original Work & Multi-Format Submissions",
    body: "All code snippets, written rationale, and uploaded visual assets must be your original work. Unattributed template reuse, plagiarized code, or unsafe file uploads will result in removal and moderation action.",
  },
  {
    title: "4. Fair Peer Evaluation & Anti-Gaming Policy",
    body: "Peer evaluation relies on honest community review. Self-voting, duplicate voting, rapid automated voting, and coordinated voting rings are prevented by platform controls and subject to review.",
  },
  {
    title: "5. Content Reporting & Administrative Moderation",
    body: "Users may report submissions or comments that violate community standards. Administrators review flagged content in the moderation queue and record actions taken, including dismissals, removals, or suspensions.",
  },
  {
    title: "6. Academic Prototype Notice",
    body: "SkillArena is an academic web development project built to demonstrate structured challenge lifecycles, multi-format submissions, and moderated peer evaluation.",
  },
];

export default function Terms() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Platform Policies
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Community rules for challenge participation, submissions, peer voting, and moderation on SkillArena.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <Card key={section.title}>
              <h2 className="text-base font-semibold text-slate-900">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.body}</p>
            </Card>
          ))}
        </div>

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
  );
}
