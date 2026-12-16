import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="border-b border-line bg-accent-tint py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: Editorial Headline, 1 Primary CTA, Tabular Facts */}
          <div className="lg:col-span-7">
            <h1 className="text-[40px] font-bold leading-[1.12] tracking-tight text-ink lg:text-[52px] lg:leading-[1.08]">
              Daily technical challenges reviewed by real developers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted">
              You get a fresh engineering, design, or writing brief each day. Submit code,
              visuals, or documentation within 24 hours, then review and vote on what your peers
              built.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button as={Link} to="/register" className="px-6">
                Create your account
              </Button>
              <a
                href="#open-challenges"
                className="rounded-[6px] px-2 py-2 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-150 ease-out hover:decoration-ink"
              >
                Browse open challenges
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-sm text-muted">Submission window</dt>
                <dd className="tabular-mono mt-1 text-xl font-semibold text-ink">24h</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Formats accepted</dt>
                <dd className="tabular-mono mt-1 text-xl font-semibold text-ink">3</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Votes per round</dt>
                <dd className="tabular-mono mt-1 text-xl font-semibold text-ink">3</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Self-votes allowed</dt>
                <dd className="tabular-mono mt-1 text-xl font-semibold text-ink">0</dd>
              </div>
            </dl>
          </div>

          {/* Right 5 columns: Devpost-style Active Brief Card */}
          <aside className="lg:col-span-5">
            <div className="rounded-[10px] border border-line bg-surface p-6">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <span className="text-sm font-medium text-muted">Active Brief · Design</span>
                <span className="rounded-[6px] border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                  Voting open
                </span>
              </div>

              <h2 className="mt-4 text-[20px] font-semibold leading-[1.35] text-ink">
                Design a Public Transit Departures Screen
              </h2>

              <p className="mt-3 text-sm leading-[1.6] text-muted">
                Create a clear, high-contrast departure screen for a high-volume urban metro
                terminal communicating line routes, track numbers, and delay alerts at a distance.
              </p>

              <div className="mt-4 rounded-[6px] border border-line bg-page p-4">
                <p className="text-sm font-semibold text-ink">Brief constraints</p>
                <p className="mt-1 text-sm leading-[1.5] text-muted">
                  1920&times;1080 resolution, WCAG AA contrast, zero external commercial brand
                  marks, single PNG/JPG screen.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <div className="tabular-mono flex items-center gap-4 text-sm text-ink">
                  <span>+15 pts</span>
                  <span className="text-muted">3 entries</span>
                </div>
                <Button as={Link} to="/login" variant="outline" className="px-3 py-2">
                  Log in to open
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
