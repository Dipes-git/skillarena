import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Search, Settings, X } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { getChallenges } from "../api/challenges";
import { getCategories } from "../api/categories";

const statusStyles = {
  SUBMISSION: "border-emerald-200 bg-emerald-50 text-emerald-800",
  VOTING: "border-brand-100 bg-brand-50 text-brand-700",
  COMPLETED: "border-slate-200 bg-slate-100 text-slate-700",
};

export default function Challenges() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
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
    const matchesStatus = selectedStatus === "ALL" || ch.status === selectedStatus;
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !query ||
      ch.title.toLowerCase().includes(query) ||
      ch.description.toLowerCase().includes(query);
    return matchesCategory && matchesStatus && matchesQuery;
  });

  return (
    <section className="bg-slate-50 py-8 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Challenge Archive</h1>
            <p className="mt-1 text-sm text-slate-600">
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

        {/* Category Pills + Search & Status Filter */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Categories:</span>
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                selectedCategory === "ALL"
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(String(cat.id))}
                className={`rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedCategory === String(cat.id)
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search challenges..."
                className="min-h-9 rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              aria-label="Filter by status"
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-700 outline-none focus:border-brand-600"
            >
              <option value="ALL">All Phases</option>
              <option value="SUBMISSION">SUBMISSION</option>
              <option value="VOTING">VOTING</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>
        </div>

        <div className="mt-5">
          <Alert>{error}</Alert>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-slate-600">Loading challenges...</p>
        ) : filtered.length === 0 ? (
          <Card className="mt-6 text-center text-sm text-slate-600">
            No challenges match the current filter.
          </Card>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ch) => (
              <Card key={ch.id} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {ch.category_name || "General"}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                        statusStyles[ch.status] || statusStyles.COMPLETED
                      }`}
                    >
                      {ch.status}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-semibold text-slate-900">{ch.title}</h2>
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {ch.difficulty} &middot; +{ch.point_value} pts
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {ch.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3.5">
                  <span className="text-xs text-slate-500">
                    {ch.submission_count} {ch.submission_count === 1 ? "entry" : "entries"}
                  </span>
                  <Button
                    variant="outline"
                    className="min-h-8 px-3 py-1 text-xs"
                    onClick={() => setActiveChallenge(ch)}
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Challenge Detail Preview Modal */}
        {activeChallenge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {activeChallenge.category_name || "General"} &middot; {activeChallenge.difficulty}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveChallenge(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close detail modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{activeChallenge.title}</h2>
                  <span
                    className={`shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold ${
                      statusStyles[activeChallenge.status] || statusStyles.COMPLETED
                    }`}
                  >
                    {activeChallenge.status}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {activeChallenge.description}
                </p>

                {activeChallenge.rules && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs font-semibold text-slate-800">
                      Mandatory Rules &amp; Constraints:
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {activeChallenge.rules}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
                  <span>Reward: +{activeChallenge.point_value} pts</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} />
                    {activeChallenge.deadline_hours > 0
                      ? `${activeChallenge.deadline_hours}h window`
                      : "Round closed"}
                  </span>
                </div>

                <div className="flex justify-end">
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
