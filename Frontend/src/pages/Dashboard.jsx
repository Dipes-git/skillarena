import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/layout/Container";
import Avatar from "../components/ui/Avatar";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { getDashboard } from "../api/dashboard";
import { getCategoryCover } from "../utils/categoryMedia";

const phaseGroups = [
  { key: "SUBMISSION", label: "Open for Submissions" },
  { key: "VOTING", label: "In Peer Voting" },
  { key: "COMPLETED", label: "Completed Archive" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePhase, setActivePhase] = useState("ALL");

  useEffect(() => {
    getDashboard()
      .then((data) => setDashboard(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const challenges = dashboard?.challenges || [];
  const leaderboard = dashboard?.leaderboard || [];
  const stats = dashboard?.stats || {
    total_challenges: 0,
    active_challenges: 0,
    total_submissions: 0,
    my_submissions: 0,
  };

  const visibleGroups =
    activePhase === "ALL"
      ? phaseGroups
      : phaseGroups.filter((g) => g.key === activePhase);

  return (
    <div className="bg-page">
      {/* Editorial Workspace Header Band */}
      <section className="border-b border-line bg-hero-tint">
        <Container className="py-8 sm:py-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-4">
              <Avatar user={user} size="md" />
              <div>
                <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
                  {user.name}
                </h1>
                <p className="mt-1 text-sm text-muted">
                  @{user.username} &middot;{" "}
                  <span className="font-semibold uppercase text-ink">{user.role}</span>{" "}
                  &middot; Joined{" "}
                  <span className="tabular-mono text-ink">
                    {new Date(user.created_at).toLocaleString()}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/submissions"
                className="inline-flex items-center gap-1.5 rounded-[6px] bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Submit entry
                <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/challenges"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-page"
              >
                Browse challenges
              </Link>
              <Link
                to="/profile"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-page"
              >
                Profile
              </Link>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-page"
                >
                  Admin portal
                </Link>
              )}
            </div>
          </div>

          {/* Integrated Hairline Stat Ledger (No floating KPI cards) */}
          <dl className="mt-8 grid grid-cols-2 border-t border-line pt-6 sm:grid-cols-4 sm:divide-x sm:divide-line">
            <div className="pb-4 sm:pb-0 sm:pr-6">
              <dt className="text-xs font-medium text-muted">Total points</dt>
              <dd className="tabular-mono mt-1 text-2xl font-bold text-ink">
                {(user.points ?? 0).toLocaleString()}
                <span className="ml-1 text-sm font-normal text-muted">pts</span>
              </dd>
            </div>

            <div className="pb-4 sm:px-6 sm:pb-0">
              <dt className="text-xs font-medium text-muted">Current streak</dt>
              <dd className="tabular-mono mt-1 text-2xl font-bold text-ink">
                {user.streak ?? 0}
                <span className="ml-1 text-sm font-normal text-muted">days</span>
              </dd>
            </div>

            <div className="pt-2 sm:px-6 sm:pt-0">
              <dt className="text-xs font-medium text-muted">Challenge wins</dt>
              <dd className="tabular-mono mt-1 text-2xl font-bold text-ink">
                {user.wins ?? 0}
              </dd>
            </div>

            <div className="pt-2 sm:pl-6 sm:pt-0">
              <dt className="text-xs font-medium text-muted">Active rounds</dt>
              <dd className="tabular-mono mt-1 text-2xl font-bold text-ink">
                {stats.active_challenges}
                <span className="text-base font-normal text-muted">
                  {" "}
                  / {stats.total_challenges}
                </span>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Main Asymmetric Workspace */}
      <section className="py-8 sm:py-12">
        <Container>
          {error && (
            <div className="mb-6">
              <Alert>{error}</Alert>
            </div>
          )}

          {loading ? (
            <p className="text-sm text-muted">Loading workspace from PostgreSQL...</p>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left 8 Cols: Editorial Challenge Ledger */}
              <div className="lg:col-span-8">
                {/* Phase Filter Underline Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line">
                  <div className="flex flex-wrap gap-6" role="tablist">
                    {[
                      { key: "ALL", label: `All (${challenges.length})` },
                      ...phaseGroups.map((g) => ({
                        key: g.key,
                        label: `${g.label} (${challenges.filter((c) => c.status === g.key).length})`,
                      })),
                    ].map((tab) => {
                      const active = activePhase === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActivePhase(tab.key)}
                          className={`cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
                            active
                              ? "border-accent font-semibold text-ink"
                              : "border-transparent text-muted hover:text-ink"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grouped Phase Sections */}
                <div className="mt-6 space-y-8">
                  {visibleGroups.map((group) => {
                    const items = challenges.filter((ch) => ch.status === group.key);
                    if (items.length === 0) return null;

                    return (
                      <div key={group.key}>
                        <div className="mb-3 flex items-baseline justify-between">
                          <h2 className="text-base font-bold text-ink">{group.label}</h2>
                          <span className="tabular-mono text-xs text-muted">
                            {items.length} {items.length === 1 ? "round" : "rounds"}
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-[10px] border border-line bg-surface divide-y divide-line">
                          {items.map((ch) => {
                            const cover = getCategoryCover(ch.category_name);
                            return (
                              <article
                                key={ch.id}
                                style={{ borderLeftColor: ch.category_color || "#005F73" }}
                                className="border-l-4 px-5 py-5 transition-colors hover:bg-page/60"
                              >
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                  <img
                                    src={cover.src}
                                    alt={cover.alt}
                                    width="320"
                                    height="220"
                                    loading="lazy"
                                    decoding="async"
                                    className="aspect-[16/9] w-full shrink-0 rounded-[6px] border border-line bg-hero-tint object-cover sm:aspect-[4/3] sm:w-36"
                                  />

                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                                      <span className="font-semibold text-ink">
                                        {ch.category_name || "General"}
                                      </span>
                                      <span>&middot;</span>
                                      <span>{ch.difficulty}</span>
                                      <span>&middot;</span>
                                      <span className="tabular-mono font-medium text-accent">
                                        +{ch.point_value} pts
                                      </span>
                                    </div>

                                    <h3 className="mt-1.5 text-base font-bold text-ink">
                                      {ch.title}
                                    </h3>

                                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                                      {ch.description}
                                    </p>

                                    {ch.rules && (
                                      <p className="mt-2.5 text-xs leading-relaxed text-muted">
                                        <span className="font-semibold text-ink">Rules: </span>
                                        {ch.rules}
                                      </p>
                                    )}
                                  </div>

                                  <div className="tabular-mono flex shrink-0 items-center justify-between gap-4 border-t border-line pt-3 text-xs text-muted sm:w-32 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
                                    <div>
                                      <p className="font-semibold text-ink">
                                        {ch.deadline_hours > 0
                                          ? `${ch.deadline_hours}h left`
                                          : "Closed"}
                                      </p>
                                      <p className="mt-0.5">
                                        {ch.submission_count}{" "}
                                        {ch.submission_count === 1 ? "entry" : "entries"}
                                      </p>
                                    </div>
                                    <Link
                                      to="/challenges"
                                      className="font-sans text-xs font-semibold text-accent hover:underline"
                                    >
                                      Open brief &rarr;
                                    </Link>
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
              </div>

              {/* Right 4 Cols: Standings Ledger + Account Record */}
              <aside className="space-y-8 lg:col-span-4">
                {/* Standings Table */}
                <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
                  <div className="flex items-center justify-between bg-[#003844] px-5 py-3.5 text-white">
                    <h2 className="text-sm font-bold tracking-tight">Standings</h2>
                    <span className="tabular-mono text-xs text-white/75">Top 5</span>
                  </div>

                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-line bg-page text-xs text-muted">
                      <tr>
                        <th className="py-2.5 pl-5 pr-2 font-medium">#</th>
                        <th className="px-2 py-2.5 font-medium">Member</th>
                        <th className="py-2.5 pl-2 pr-5 text-right font-medium">Points</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {leaderboard.map((member, index) => {
                        const isMe = member.username === user.username;
                        return (
                          <tr
                            key={member.id}
                            className={isMe ? "bg-hero-tint/70" : "bg-surface"}
                          >
                            <td className="tabular-mono py-3 pl-5 pr-2 text-xs font-semibold text-muted">
                              {String(index + 1).padStart(2, "0")}
                            </td>
                            <td className="px-2 py-3">
                              <div className="flex items-center gap-2.5">
                                <Avatar user={member} size="sm" />
                                <div>
                                  <p className="font-semibold text-ink">
                                    @{member.username}
                                    {isMe && (
                                      <span className="ml-1.5 text-xs font-normal text-accent">
                                        (you)
                                      </span>
                                    )}
                                  </p>
                                  <p className="tabular-mono text-xs text-muted">
                                    {member.wins}W &middot; {member.streak}d streak
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="tabular-mono py-3 pl-2 pr-5 text-right font-bold text-ink">
                              {member.points}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Account Record Ledger */}
                <div className="rounded-[10px] border border-line bg-surface p-5">
                  <h2 className="text-sm font-bold text-ink">Account Record</h2>
                  <dl className="mt-3 divide-y divide-line text-xs">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted">Full name</dt>
                      <dd className="font-medium text-ink">{user.name}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted">Role</dt>
                      <dd className="font-semibold uppercase text-ink">{user.role}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted">Created</dt>
                      <dd className="tabular-mono text-right text-ink">
                        {new Date(user.created_at).toLocaleString()}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted">Platform entries</dt>
                      <dd className="tabular-mono font-medium text-ink">
                        {stats.total_submissions} total ({stats.my_submissions} yours)
                      </dd>
                    </div>
                  </dl>
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
