import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="border-b border-slate-200 bg-slate-50">
      <Container className="py-16 text-center sm:py-24">
        <p className="inline-block rounded-md border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          Daily developer arena · 24-hour cycle
        </p>

        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          One daily technical challenge. 24 hours to submit. Peer-reviewed by developers.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
          Practice across design, frontend code, technical writing, and system architecture.
          Submit working solutions, review entries from peers, and build a verifiable track record.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/register" className="sm:min-w-44">
            Create an account
          </Button>
          <Button as="a" href="#features" variant="outline">
            See platform features
          </Button>
        </div>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white py-4">
          <div className="px-4">
            <p className="text-2xl font-bold text-slate-900">24h</p>
            <p className="text-xs text-slate-600">Submission window</p>
          </div>
          <div className="px-4">
            <p className="text-2xl font-bold text-slate-900">3</p>
            <p className="text-xs text-slate-600">Formats supported</p>
          </div>
          <div className="px-4">
            <p className="text-2xl font-bold text-slate-900">4</p>
            <p className="text-xs text-slate-600">Skill tracks</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
