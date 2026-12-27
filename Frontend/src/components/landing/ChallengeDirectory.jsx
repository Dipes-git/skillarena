import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import { getCategoryCover } from "../../utils/categoryMedia";

const boardChallenges = [
  {
    id: 2,
    title: "Build an Accessible Range Slider Component",
    category: "Code",
    accentBorder: "border-l-[#0F766E]",
    difficulty: "Advanced",
    points: "+20 pts",
    phase: "SUBMISSION",
    meta: "18h left",
    rules: "Pure HTML/CSS/JS, full keyboard navigation, dynamic ARIA attributes.",
  },
  {
    id: 1,
    title: "Design a Public Transit Departures Screen",
    category: "Design",
    accentBorder: "border-l-[#B83280]",
    difficulty: "Intermediate",
    points: "+15 pts",
    phase: "VOTING",
    meta: "3 entries",
    rules:
      "1920x1080 resolution, WCAG AA contrast, zero external commercial marks, single PNG/JPG.",
  },
  {
    id: 3,
    title: "Write Error Guidance for a Database Migration Failure",
    category: "Writing",
    accentBorder: "border-l-[#C05621]",
    difficulty: "Beginner",
    points: "+10 pts",
    phase: "COMPLETED",
    meta: "Closed",
    rules:
      "Maximum 250 words with remediation steps, rollback notice, and incident link guidance.",
  },
];

const phaseGroups = [
  { key: "SUBMISSION", label: "Open for Submissions" },
  { key: "VOTING", label: "In Peer Voting" },
  { key: "COMPLETED", label: "Completed Archive" },
];

export default function ChallengeDirectory() {
  const [activePhase, setActivePhase] = useState("ALL");

  const visibleGroups =
    activePhase === "ALL"
      ? phaseGroups
      : phaseGroups.filter((g) => g.key === activePhase);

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

        <div className="mt-6 flex flex-wrap gap-2 border-b border-line pb-3">
          <button
            type="button"
            onClick={() => setActivePhase("ALL")}
            className={`cursor-pointer rounded-[6px] px-3 py-2 text-sm font-semibold transition-colors duration-150 ease-out ${
              activePhase === "ALL"
                ? "bg-accent text-white"
                : "text-muted hover:bg-surface hover:text-ink"
            }`}
          >
            All Phases
          </button>
          {phaseGroups.map((group) => (
            <button
              key={group.key}
              type="button"
              onClick={() => setActivePhase(group.key)}
              className={`cursor-pointer rounded-[6px] px-3 py-2 text-sm font-semibold transition-colors duration-150 ease-out ${
                activePhase === group.key
                  ? "bg-accent text-white"
                  : "text-muted hover:bg-surface hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-8">
          {visibleGroups.map((group) => {
            const items = boardChallenges.filter((ch) => ch.phase === group.key);
            if (items.length === 0) return null;

            return (
              <div key={group.key}>
                <h3 className="text-base font-bold text-ink">{group.label}</h3>
                <div className="mt-3 flex flex-col gap-4">
                  {items.map((item) => {
                    const cover = getCategoryCover(item.category);
                    return (
                      <article
                        key={item.id}
                        className={`grid gap-5 overflow-hidden rounded-[10px] border border-line border-l-4 ${item.accentBorder} bg-surface p-5 transition-shadow duration-150 ease-out hover:shadow-[0_2px_6px_rgba(17,24,39,0.06)] lg:grid-cols-12 lg:items-center`}
                      >
                        <div className="lg:col-span-3">
                          <img
                            src={cover.src}
                            alt={cover.alt}
                            width="480"
                            height="320"
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full rounded-[6px] border border-line bg-hero-tint object-cover"
                          />
                        </div>

                        <div className="lg:col-span-6">
                          <p className="text-sm text-muted">
                            <span className="font-semibold text-ink">{item.category}</span> &middot;{" "}
                            {item.difficulty}
                          </p>

                          <h4 className="mt-1.5 text-[20px] font-semibold leading-[1.35] text-ink">
                            {item.title}
                          </h4>

                          <p className="mt-2 text-sm leading-[1.5] text-muted">{item.rules}</p>
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-line pt-4 lg:col-span-3 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                          <div className="tabular-mono flex items-center gap-4 lg:flex-col lg:items-end lg:gap-1">
                            <span className="text-base font-semibold text-ink">{item.points}</span>
                            <span className="text-sm text-muted">{item.meta}</span>
                          </div>
                          <Link
                            to="/login"
                            className="rounded-[6px] border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 ease-out hover:bg-page"
                          >
                            View brief
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
