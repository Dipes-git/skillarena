import { useEffect, useState } from "react";
import { Award, Clock, Flame, Layers, Trophy } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { getDashboard } from "../api/dashboard";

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

  return (
    <section className="bg-page py-8 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[28px] font-bold text-ink sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-muted">
              @{user.username} &middot; Role:{" "}
              <span className="font-semibold uppercase text-ink">{user.role}</span>{" "}
              &middot; Account created:{" "}
              <span className="tabular-mono font-medium text-ink">
                {new Date(user.created_at).toLocaleString()}
              </span>
            </p>
          </div>
          <p className="text-xs font-medium text-muted">
            PostgreSQL connected &middot; {stats.total_submissions} total submissions
          </p>
        </div>

        {/* User & Platform KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-6">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium">Total Points</span>
              <Trophy size={16} className="text-ink" />
            </div>
            <p className="tabular-mono mt-2 text-2xl font-bold text-ink">
              {user.points ?? 0} pts
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium">Current Streak</span>
              <Flame size={16} className="text-ink" />
            </div>
            <p className="tabular-mono mt-2 text-2xl font-bold text-ink">
              {user.streak ?? 0} days
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium">Challenge Wins</span>
              <Award size={16} className="text-ink" />
            </div>
            <p className="tabular-mono mt-2 text-2xl font-bold text-ink">{user.wins ?? 0}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium">Active Rounds</span>
              <Layers size={16} className="text-ink" />
            </div>
            <p className="tabular-mono mt-2 text-2xl font-bold text-ink">
              {stats.active_challenges} / {stats.total_challenges}
            </p>
          </Card>
        </div>

        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-muted">Loading challenges from PostgreSQL...</p>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Challenges Grouped by Phase (No status pill badges) */}
            <div className="space-y-8 lg:col-span-8">
              {phaseGroups.map((group) => {
                const items = challenges.filter((ch) => ch.status === group.key);
                if (items.length === 0) return null;

                return (
                  <div key={group.key}>
                    <div className="flex items-baseline justify-between border-b border-line pb-2">
                      <h2 className="text-lg font-bold text-ink">{group.label}</h2>
                      <span className="tabular-mono text-xs text-muted">
                        {items.length} {items.length === 1 ? "round" : "rounds"}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-4">
                      {items.map((ch) => (
                        <article
                          key={ch.id}
                          style={{ borderLeftColor: ch.category_color || "#005F73" }}
                          className="rounded-[10px] border border-line border-l-4 bg-surface p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                            <span className="font-semibold text-ink">
                              {ch.category_name || "General"}
                            </span>
                            <span className="tabular-mono">
                              {ch.difficulty} &middot; +{ch.point_value} pts
                            </span>
                          </div>

                          <h3 className="mt-2 text-base font-semibold text-ink">{ch.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {ch.description}
                          </p>

                          {ch.rules && (
                            <div className="mt-3 rounded-[6px] border border-line bg-page p-3">
                              <p className="text-xs font-semibold text-ink">Rules</p>
                              <p className="mt-1 text-xs text-muted">{ch.rules}</p>
                            </div>
                          )}

                          <div className="tabular-mono mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
                            <span>{ch.submission_count} submissions</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} />
                              {ch.deadline_hours > 0 ? `${ch.deadline_hours}h remaining` : "Closed"}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Leaderboard Sidebar */}
            <div className="lg:col-span-4">
              <h2 className="text-lg font-bold text-ink">Top Leaderboard</h2>
              <p className="mt-1 text-xs text-muted">Current standings from PostgreSQL.</p>

              <Card className="mt-4 p-0">
                <ul className="divide-y divide-line">
                  {leaderboard.map((member, index) => (
                    <li
                      key={member.id}
                      className="flex items-center justify-between px-4 py-4 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="tabular-mono flex h-7 w-7 items-center justify-center rounded-[6px] bg-page text-xs font-bold text-ink">
                          #{index + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-ink">@{member.username}</p>
                          <p className="tabular-mono text-xs text-muted">
                            {member.wins} wins &middot; {member.streak}d streak
                          </p>
                        </div>
                      </div>
                      <span className="tabular-mono font-bold text-ink">{member.points} pts</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
