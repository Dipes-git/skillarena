import { NavLink } from "react-router-dom";

const steps = [
  {
    num: "01",
    title: "Submit within 24 hours",
    body: "Work on one concrete brief in Code, Design, Writing, or Photo under fixed rules.",
  },
  {
    num: "02",
    title: "Anonymous peer voting",
    body: "Author identities stay hidden until voting closes so entries are judged on the work.",
  },
  {
    num: "03",
    title: "Public standings and archive",
    body: "Every completed round records points, streaks, and winning entries in PostgreSQL.",
  },
];

export default function AuthCard({ title, subtitle, children }) {
  const tabClass = ({ isActive }) =>
    `flex-1 border-b-2 py-3.5 text-center text-sm transition-colors ${
      isActive
        ? "border-accent font-semibold text-ink"
        : "border-transparent font-medium text-muted hover:text-ink"
    }`;

  return (
    <div className="bg-page">
      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-[1440px] 2xl:max-w-[1600px] lg:grid-cols-12">
        <div className="flex flex-col justify-between bg-[#003844] px-6 py-10 text-white sm:px-10 lg:col-span-5 lg:py-12">
          <div>
            <p className="tabular-mono text-xs text-white/70">SkillArena &middot; Member Access</p>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-[34px]">
              Daily timed briefs.
              <br />
              Scored by your peers.
            </h1>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Sign in to submit entries, vote anonymously on active rounds, and track your
              standing across four disciplines.
            </p>

            <figure className="mt-6 overflow-hidden rounded-[8px] border border-white/15">
              <img
                src="/gallery/arena-design.jpg"
                alt="Printed interface wireframes and marine-teal swatches on a studio desk"
                width="720"
                height="480"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>

            <ol className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {steps.map((step) => (
                <li key={step.num} className="flex gap-4 py-3.5">
                  <span className="tabular-mono pt-0.5 text-xs font-semibold text-[#7DD3E8]">
                    {step.num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 pt-2 text-xs">
            <div>
              <dt className="text-white/60">Disciplines</dt>
              <dd className="mt-1 font-medium text-white">Design, Code, Writing, Photo</dd>
            </div>
            <div>
              <dt className="text-white/60">Round cycle</dt>
              <dd className="tabular-mono mt-1 font-medium text-white">24h submit / 24h vote</dd>
            </div>
          </dl>
        </div>

        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:col-span-7 lg:py-12">
          <div className="w-full max-w-lg overflow-hidden rounded-[10px] border border-line bg-surface">
            <div className="flex border-b border-line bg-hero-tint/50">
              <NavLink to="/login" className={tabClass}>
                Log in
              </NavLink>
              <NavLink to="/register" className={tabClass}>
                Create account
              </NavLink>
            </div>

            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">{title}</h2>
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
              <div className="mt-6">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
