import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white py-12 sm:py-16">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline & Specs (No Image) */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Daily round active · 24-hour cycle
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              One daily creative challenge.
              <br />
              24 hours to submit. The community votes.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Every day at midnight UTC, a single prompt is published across design, frontend code,
              writing, or photography. Submit one piece of work, review what other people built,
              and vote for the best entries.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button as={Link} to="/register" className="gap-2">
                <span>Enter today&apos;s arena</span>
                <ArrowRight size={16} />
              </Button>
              <Button as="a" href="#how" variant="outline">
                See how it works
              </Button>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xl font-bold text-slate-900">24h</p>
                <p className="text-xs text-slate-500">submission window</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">3</p>
                <p className="text-xs text-slate-500">votes per person</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">4</p>
                <p className="text-xs text-slate-500">categories rotated</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">+10 pts</p>
                <p className="text-xs text-slate-500">1st place finish</p>
              </div>
            </div>
          </div>

          {/* Right Column: Active Challenge Preview Card (No Image) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md border border-pink-200 bg-pink-50 px-2.5 py-0.5 text-xs font-medium text-pink-700">
                  Design
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock size={13} />
                  Phase: VOTING
                </span>
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                Design a Public Transit Departures Screen
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Create a clear, high-contrast departure screen for a high-volume urban metro
                terminal. The display must communicate line routes, track numbers, and delay
                alerts at a distance.
              </p>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs font-semibold text-slate-800">Rules &amp; Constraints:</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  1920&times;1080 resolution; must pass WCAG AA contrast standards; zero external
                  commercial brand marks; submit single PNG/JPG screen.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="text-xs font-medium text-slate-500">3 submissions received</span>
                <Button as={Link} to="/login" className="min-h-9 px-3.5 py-1.5 text-xs">
                  Open Challenge
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
