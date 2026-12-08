import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Shield } from "lucide-react";
import Container from "./Container";
import Button from "../ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-brand-600" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
            <Shield size={20} className="text-brand-600" />
            <span>SkillArena</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <a href="/#how" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              How it works
            </a>
            <NavLink to="/terms" className={navLinkClass}>
              Terms & Conditions
            </NavLink>
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button as={Link} to="/login" variant="outline" className="min-h-9 px-3.5 py-1.5 text-xs">
            Log In
          </Button>
          <Button as={Link} to="/register" className="min-h-9 px-3.5 py-1.5 text-xs">
            Sign Up
          </Button>
        </div>

        <button
          type="button"
          className="min-h-10 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Home
            </Link>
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
              Terms & Conditions
            </Link>
            <div className="mt-2 flex flex-col gap-2">
              <Button as={Link} to="/login" variant="outline" onClick={() => setOpen(false)}>
                Log In
              </Button>
              <Button as={Link} to="/register" onClick={() => setOpen(false)}>
                Sign Up
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
