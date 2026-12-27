import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="border-b border-line bg-accent-tint py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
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

          <aside className="lg:col-span-6">
            <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
              <img
                src="/gallery/hero-arena.jpg"
                alt="Minimalist transit departures display design brief on a sunlit studio desk"
                width="960"
                height="640"
                decoding="async"
                className="aspect-[16/9] w-full border-b border-line bg-hero-tint object-cover"
              />

              <div className="border-l-4 border-l-[#B83280] p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-ink">Design &middot; Intermediate</span>
                  <span className="tabular-mono text-muted">In Peer Voting</span>
                </div>

                <h2 className="mt-2.5 text-[20px] font-bold leading-[1.3] text-ink">
                  Design a Public Transit Departures Screen
                </h2>

                <p className="mt-2 text-sm leading-[1.6] text-muted">
                  Create a high-contrast urban metro departure board communicating routes, track
                  numbers, and live delay alerts clearly from a distance.
                </p>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Constraints: </span>
                  1920&times;1080 resolution, WCAG AA contrast, zero external commercial brand
                  marks, single PNG/JPG screen.
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <div className="tabular-mono flex items-center gap-4 text-sm text-ink">
                    <span className="font-semibold">+15 pts</span>
                    <span className="text-muted">3 entries</span>
                  </div>
                  <Button as={Link} to="/login" variant="outline" className="px-3.5 py-2">
                    Log in to open
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
