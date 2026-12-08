import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
          Skill<span className="text-brand-600">Arena</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="/#features" className="text-sm font-medium text-slate-600 hover:text-brand-600">
            Features
          </a>
          <a href="/#how" className="text-sm font-medium text-slate-600 hover:text-brand-600">
            How it works
          </a>
          <Link to="/terms" className="text-sm font-medium text-slate-600 hover:text-brand-600">
            Terms
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button as={Link} to="/login" variant="ghost">
            Log in
          </Button>
          <Button as={Link} to="/register">
            Get started
          </Button>
        </div>

        <button
          type="button"
          className="min-h-11 rounded-lg px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            <a
              href="/#features"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Features
            </a>
            <a
              href="/#how"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              How it works
            </a>
            <Link
              to="/terms"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Terms and Conditions
            </Link>
            <div className="mt-2 flex flex-col gap-2">
              <Button as={Link} to="/login" variant="outline" onClick={() => setOpen(false)}>
                Log in
              </Button>
              <Button as={Link} to="/register" onClick={() => setOpen(false)}>
                Get started
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
