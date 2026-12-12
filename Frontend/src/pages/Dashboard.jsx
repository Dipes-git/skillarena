import { useEffect, useState } from "react";
import { Award, Clock, Flame, Layers, Trophy } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { getDashboard } from "../api/dashboard";

const statusStyles = {
  SUBMISSION: "border-emerald-200 bg-emerald-50 text-emerald-800",
  VOTING: "border-brand-100 bg-brand-50 text-brand-700",
  COMPLETED: "border-slate-200 bg-slate-100 text-slate-700",
};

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
    <section className="bg-slate-50 py-8 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              SkillArena Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              @{user.username} &middot; Role:{" "}
              <span className="font-medium uppercase text-slate-800">{user.role}</span>{" "}
              &middot; Account created:{" "}
              <span className="font-medium text-slate-800">
                {new Date(user.created_at).toLocaleString()}
              </span>
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Connected to PostgreSQL</span>
          </div>
        </div>

        {/* User & Platform KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Total Points</span>
              <Trophy size={16} className="text-brand-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{user.points ?? 0} pts</p>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Current Streak</span>
              <Flame size={16} className="text-brand-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{user.streak ?? 0} days</p>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Challenge Wins</span>
              <Award size={16} className="text-brand-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{user.wins ?? 0}</p>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Active Rounds</span>
              <Layers size={16} className="text-brand-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {stats.active_challenges} / {stats.total_challenges}
            </p>
          </Card>
        </div>

        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-slate-600">Loading challenges from PostgreSQL...</p>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Challenges from Protected API */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Challenges</h2>
                  <p className="text-xs text-slate-600">
                    Loaded live from the protected PostgreSQL API route (`/api/dashboard`).
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {stats.total_submissions} total submissions
                </span>
              </div>

              <div className="mt-4 grid gap-4">
                {challenges.map((ch) => (
                  <Card key={ch.id} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {ch.category_name || "General"}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {ch.difficulty} &middot; +{ch.point_value} pts
                        </span>
                      </div>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                          statusStyles[ch.status] || statusStyles.COMPLETED
                        }`}
                      >
                        {ch.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-semibold text-slate-900">{ch.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {ch.description}
                    </p>

                    {ch.rules && (
                      <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <p className="text-xs font-semibold text-slate-800">Rules:</p>
                        <p className="mt-0.5 text-xs text-slate-600">{ch.rules}</p>
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500">
                      <span>{ch.submission_count} submissions</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {ch.deadline_hours > 0 ? `${ch.deadline_hours}h remaining` : "Closed"}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Leaderboard Sidebar */}
            <div className="lg:col-span-4">
              <h2 className="text-lg font-bold text-slate-900">Top Leaderboard</h2>
              <p className="text-xs text-slate-600">Current standings from PostgreSQL `users`.</p>

              <Card className="mt-4 p-0">
                <ul className="divide-y divide-slate-200">
                  {leaderboard.map((member, index) => (
                    <li
                      key={member.id}
                      className="flex items-center justify-between px-4 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700">
                          #{index + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-900">@{member.username}</p>
                          <p className="text-xs text-slate-500">
                            {member.wins} wins &middot; {member.streak}d streak
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-brand-600">{member.points} pts</span>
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
