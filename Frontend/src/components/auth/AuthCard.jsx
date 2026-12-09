import { NavLink } from "react-router-dom";
import { Award, CheckSquare, Clock, Shield, Trophy } from "lucide-react";

export default function AuthCard({ title, subtitle, children }) {
  const tabClass = ({ isActive }) =>
    `flex-1 border-b-2 py-3.5 text-center text-sm font-semibold transition-colors ${
      isActive
        ? "border-brand-600 text-brand-600"
        : "border-transparent text-slate-500 hover:text-slate-800"
    }`;

  return (
    <div className="bg-slate-50">
      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl lg:grid-cols-12">
        {/* Left Panel: Product Context & Showcase (matches Proposal Figures 5 & 6) */}
        <div className="flex flex-col justify-center border-b border-slate-200 px-6 py-10 sm:px-10 lg:col-span-6 lg:border-b-0 lg:border-r lg:py-12">
          <div className="mx-auto w-full max-w-md">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
              <Shield size={20} className="text-brand-600" />
              <span>SkillArena</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Enter the arena.
              <br />
              Prove your craft.
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Join daily creative competitions in design, code, writing, and photography.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                  <Trophy size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Daily creative challenges</p>
                  <p className="text-xs text-slate-600">
                    Fresh prompts released every 24 hours with clear constraints.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                  <CheckSquare size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Vote on community entries</p>
                  <p className="text-xs text-slate-600">
                    Blind peer evaluation and fair community scoring.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                  <Award size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Win and defend your title</p>
                  <p className="text-xs text-slate-600">
                    Earn placement points, hold titles, and build your winning streak.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Today&apos;s Challenge
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-900">
                  Design a Public Transit Screen
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} />
                    06:22:10 left
                  </span>
                  <span>3 entries</span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Top Creators This Week
                </p>
                <div className="mt-1.5 space-y-1 text-xs text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>1. @alex_craft</span>
                    <span className="font-semibold text-slate-900">1,240 pts</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>2. @maya_ux</span>
                    <span className="font-semibold text-slate-900">980 pts</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>3. @dev_rohit</span>
                    <span className="font-semibold text-slate-900">840 pts</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Daily peer evaluation active across 4 skill categories.</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Tabbed Login / Register Card */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:col-span-6 lg:py-12">
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex border-b border-slate-200">
              <NavLink to="/login" className={tabClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={tabClass}>
                Register
              </NavLink>
            </div>

            <div className="p-6 sm:p-7">
              <h2 className="text-xl font-bold text-slate-900">{title}</h2>
              <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
              <div className="mt-5">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
