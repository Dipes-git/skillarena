import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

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
            {user ? (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/challenges" className={navLinkClass}>
                  Challenges
                </NavLink>
                {user.role === "admin" && (
                  <NavLink to="/admin" className={navLinkClass}>
                    Admin Portal
                  </NavLink>
                )}
              </>
            ) : (
              <>
                <a href="/#how" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                  How it works
                </a>
                <NavLink to="/terms" className={navLinkClass}>
                  Terms &amp; Conditions
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          {user ? (
            <>
              <span className="text-xs font-medium text-slate-600">
                Hi, <span className="font-semibold text-slate-900">{user.name}</span>
                <span className="ml-1.5 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                  {user.role}
                </span>
              </span>
              <Button variant="outline" onClick={handleLogout} className="min-h-9 px-3.5 py-1.5 text-xs">
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="outline" className="min-h-9 px-3.5 py-1.5 text-xs">
                Log In
              </Button>
              <Button as={Link} to="/register" className="min-h-9 px-3.5 py-1.5 text-xs">
                Sign Up
              </Button>
            </>
          )}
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
              onClick={closeMenu}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Dashboard
                </Link>
                <Link
                  to="/challenges"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Challenges
                </Link>
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-700 hover:bg-brand-50"
                  >
                    Admin Portal
                  </Link>
                )}
              </>
            ) : (
              <>
                <a
                  href="/#how"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  How it works
                </a>
                <Link
                  to="/terms"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Terms &amp; Conditions
                </Link>
              </>
            )}

            <div className="mt-2 flex flex-col gap-2">
              {user ? (
                <>
                  <p className="px-3 text-xs text-slate-600">
                    Signed in as {user.name} ({user.role})
                  </p>
                  <Button variant="outline" onClick={handleLogout}>
                    Log Out
                  </Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/login" variant="outline" onClick={closeMenu}>
                    Log In
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu}>
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
