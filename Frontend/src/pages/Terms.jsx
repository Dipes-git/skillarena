import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By creating an account or accessing SkillArena, you agree to comply with these Terms and Conditions and all challenge guidelines published by platform administrators.",
  },
  {
    title: "2. Account Responsibility",
    body: "You are responsible for maintaining the confidentiality of your login credentials and for all submissions, comments, and votes made under your account. Creating multiple accounts to manipulate rankings is prohibited.",
  },
  {
    title: "3. Original Submissions & Academic Integrity",
    body: "All code snippets, written explanations, and visual designs submitted to challenges must be your own work. Copying unattributed templates, submitting plagiarized code, or uploading malicious payloads will result in removal and account suspension.",
  },
  {
    title: "4. Fair Peer Evaluation & Anti-Gaming Policy",
    body: "Peer voting is designed to reward technical quality. Self-voting, duplicate voting, automated vote scripting, and coordinated voting rings are blocked by system controls and subject to moderation review.",
  },
  {
    title: "5. Content Moderation & Reporting",
    body: "Users may report submissions or comments that violate these rules. Administrators review queued reports and may dismiss flags, remove offending entries, or suspend accounts to keep the community constructive.",
  },
  {
    title: "6. Educational Prototype Scope",
    body: "SkillArena is developed as an academic web engineering prototype. Account data, challenge scores, and leaderboard rankings are maintained for educational assessment and peer-review demonstration.",
  },
];

export default function Terms() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Platform Guidelines
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Rules governing participation, submissions, peer voting, and moderation on SkillArena.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <Card key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{section.body}</p>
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
