import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, FileText, Search, Settings, X } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { getChallenges } from "../api/challenges";
import { getCategories } from "../api/categories";
import { challengeBriefUrl } from "../utils/urls";
import { getCategoryCover } from "../utils/categoryMedia";

const phaseGroups = [
  { key: "SUBMISSION", label: "Open for Submissions" },
  { key: "VOTING", label: "In Peer Voting" },
  { key: "COMPLETED", label: "Completed Archive" },
];

export default function Challenges() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedPhase, setSelectedPhase] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getChallenges(), getCategories()])
      .then(([challengeRows, categoryRows]) => {
        setChallenges(challengeRows);
        setCategories(categoryRows);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = challenges.filter((ch) => {
    const matchesCategory =
      selectedCategory === "ALL" || String(ch.category_id) === String(selectedCategory);
    const matchesPhase = selectedPhase === "ALL" || ch.status === selectedPhase;
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !query ||
      ch.title.toLowerCase().includes(query) ||
      ch.description.toLowerCase().includes(query);
    return matchesCategory && matchesPhase && matchesQuery;
  });

  const visibleGroups =
    selectedPhase === "ALL"
      ? phaseGroups
      : phaseGroups.filter((g) => g.key === selectedPhase);

  return (
    <section className="bg-page py-8 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[28px] font-bold text-ink sm:text-3xl">Challenge Archive</h1>
            <p className="mt-1 text-sm text-muted">
              Browse active submission rounds, open voting periods, and completed challenges.
            </p>
          </div>
          {user?.role === "admin" && (
            <Button as={Link} to="/admin" className="gap-2">
              <Settings size={15} />
              <span>Manage Challenges (Admin)</span>
            </Button>
          )}
        </div>

        {/* Phase Tabs + Category Select & Search (No pill badges) */}
        <div className="mt-6 flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedPhase("ALL")}
              className={`rounded-[6px] px-3 py-2 text-sm font-semibold transition-colors duration-150 ease-out ${
                selectedPhase === "ALL"
                  ? "bg-accent text-white"
                  : "text-muted hover:bg-surface hover:text-ink"
              }`}
            >
              All Phases ({challenges.length})
            </button>
            {phaseGroups.map((group) => {
              const count = challenges.filter((ch) => ch.status === group.key).length;
              return (
                <button
                  key={group.key}
                  type="button"
                  onClick={() => setSelectedPhase(group.key)}
                  className={`rounded-[6px] px-3 py-2 text-sm font-semibold transition-colors duration-150 ease-out ${
                    selectedPhase === group.key
                      ? "bg-accent text-white"
                      : "text-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {group.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search challenges..."
                className="min-h-11 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="min-h-11 rounded-[6px] border border-line bg-surface px-3 text-sm text-ink outline-none focus:border-accent"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <Alert>{error}</Alert>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-muted">Loading challenges...</p>
        ) : filtered.length === 0 ? (
          <Card className="mt-6 text-center text-sm text-muted">
            No challenges match the current filter.
          </Card>
        ) : (
          <div className="mt-8 space-y-10">
            {visibleGroups.map((group) => {
              const items = filtered.filter((ch) => ch.status === group.key);
              if (items.length === 0) return null;

              return (
                <div key={group.key}>
                  <div className="flex items-baseline justify-between border-b border-line pb-2">
                    <h2 className="text-lg font-bold text-ink">{group.label}</h2>
                    <span className="tabular-mono text-xs text-muted">
                      {items.length} {items.length === 1 ? "challenge" : "challenges"}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((ch) => {
                      const cover = getCategoryCover(ch.category_name);
                      return (
                        <article
                          key={ch.id}
                          style={{ borderLeftColor: ch.category_color || "#005F73" }}
                          className="flex flex-col overflow-hidden rounded-[10px] border border-line border-l-4 bg-surface transition-shadow duration-150 ease-out hover:shadow-[0_2px_6px_rgba(17,24,39,0.06)]"
                        >
                          <img
                            src={cover.src}
                            alt={cover.alt}
                            width="600"
                            height="360"
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/9] w-full border-b border-line bg-hero-tint object-cover"
                          />

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                                <span className="font-semibold text-ink">
                                  {ch.category_name || "General"}
                                </span>
                                <span className="tabular-mono">
                                  {ch.difficulty} &middot; +{ch.point_value} pts
                                </span>
                              </div>

                              <h3 className="mt-2.5 text-base font-semibold leading-snug text-ink">
                                {ch.title}
                              </h3>
                              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                                {ch.description}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                              <span className="tabular-mono text-xs text-muted">
                                {ch.submission_count}{" "}
                                {ch.submission_count === 1 ? "entry" : "entries"}
                              </span>
                              <Button
                                variant="outline"
                                className="px-3 py-2 text-xs"
                                onClick={() => setActiveChallenge(ch)}
                              >
                                View Details
                              </Button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Challenge Detail Modal */}
        {activeChallenge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#003844]/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[10px] border border-line bg-surface shadow-[0_12px_28px_rgba(17,24,39,0.12)]">
              <img
                src={getCategoryCover(activeChallenge.category_name).src}
                alt={getCategoryCover(activeChallenge.category_name).alt}
                width="640"
                height="320"
                className="aspect-[16/8] w-full border-b border-line bg-hero-tint object-cover"
              />
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <p className="text-sm font-semibold text-ink">
                  {activeChallenge.category_name || "General"} &middot;{" "}
                  <span className="font-normal text-muted">{activeChallenge.difficulty}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setActiveChallenge(null)}
                  className="rounded-[6px] p-1 text-muted hover:bg-page hover:text-ink"
                  aria-label="Close detail modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 p-6">
                <h2 className="text-xl font-bold text-ink">{activeChallenge.title}</h2>
                <p className="text-sm leading-relaxed text-muted">
                  {activeChallenge.description}
                </p>

                {activeChallenge.rules && (
                  <div className="rounded-[6px] border border-line bg-page p-4">
                    <p className="text-sm font-semibold text-ink">
                      Mandatory Rules &amp; Constraints
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {activeChallenge.rules}
                    </p>
                  </div>
                )}

                <div className="tabular-mono flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                  <span>Reward: +{activeChallenge.point_value} pts</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} />
                    {activeChallenge.deadline_hours > 0
                      ? `${activeChallenge.deadline_hours}h window`
                      : "Round closed"}
                  </span>
                </div>

                {activeChallenge.has_brief && (
                  <div className="border-t border-line pt-4">
                    <a
                      href={challengeBriefUrl(activeChallenge.id)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      <FileText size={14} />
                      Open official PDF brief
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap justify-end gap-2.5">
                  <Button as={Link} to="/submissions">
                    Submit entry
                  </Button>
                  <Button variant="outline" onClick={() => setActiveChallenge(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
