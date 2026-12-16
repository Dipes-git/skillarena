import { Link } from "react-router-dom";
import Container from "../layout/Container";

const boardChallenges = [
  {
    id: 1,
    title: "Design a Public Transit Departures Screen",
    category: "Design",
    accentBorder: "border-l-[#B83280]",
    difficulty: "Intermediate",
    points: "+15 pts",
    phase: "Voting",
    phaseClass: "border-amber-200 bg-amber-50 text-amber-800",
    meta: "3 entries",
    rules:
      "1920x1080 resolution, WCAG AA contrast, zero external commercial marks, single PNG/JPG.",
  },
  {
    id: 2,
    title: "Build an Accessible Range Slider Component",
    category: "Code",
    accentBorder: "border-l-[#0F766E]",
    difficulty: "Advanced",
    points: "+20 pts",
    phase: "Submission",
    phaseClass: "border-teal-200 bg-teal-50 text-teal-800",
    meta: "18h left",
    rules: "Pure HTML/CSS/JS, full keyboard navigation, dynamic ARIA attributes.",
  },
  {
    id: 3,
    title: "Write Error Guidance for a Database Migration Failure",
    category: "Writing",
    accentBorder: "border-l-[#C05621]",
    difficulty: "Beginner",
    points: "+10 pts",
    phase: "Completed",
    phaseClass: "border-line bg-page text-muted",
    meta: "Closed",
    rules:
      "Maximum 250 words with remediation steps, rollback notice, and incident link guidance.",
  },
];

export default function ChallengeDirectory() {
  return (
    <section id="open-challenges" className="scroll-mt-16 bg-page py-16">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[28px] font-bold leading-[1.25] text-ink">
              Challenges on the board
            </h2>
            <p className="mt-2 text-base text-muted">
              Every round moves through three fixed phases: Submission, Voting, and Completed.
            </p>
          </div>
          <Link
            to="/register"
            className="text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-150 ease-out hover:decoration-ink"
          >
            Join to view full archive
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          {boardChallenges.map((item) => (
            <article
              key={item.id}
              className={`grid gap-4 rounded-[10px] border border-line border-l-4 ${item.accentBorder} bg-surface p-6 transition-shadow duration-150 ease-out hover:shadow-[0_2px_6px_rgba(17,24,39,0.06)] lg:grid-cols-12 lg:items-center`}
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-semibold text-ink">{item.category}</span>
                  <span className="text-muted">&middot;</span>
                  <span className="text-muted">{item.difficulty}</span>
                  <span
                    className={`rounded-[6px] border px-2 py-1 text-xs font-semibold ${item.phaseClass}`}
                  >
                    {item.phase}
                  </span>
                </div>

                <h3 className="mt-2 text-[20px] font-semibold leading-[1.35] text-ink">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-[1.5] text-muted">{item.rules}</p>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-line pt-4 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                <div className="tabular-mono flex items-center gap-4 lg:flex-col lg:items-end lg:gap-1">
                  <span className="text-base font-semibold text-ink">{item.points}</span>
                  <span className="text-sm text-muted">{item.meta}</span>
                </div>
                <Link
                  to="/login"
                  className="rounded-[6px] border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 ease-out hover:bg-page active:bg-slate-200"
                >
                  View brief
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
