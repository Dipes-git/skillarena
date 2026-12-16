import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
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
    `rounded-[6px] px-3 py-2 text-sm font-medium transition-colors duration-150 ease-out ${
      isActive
        ? "bg-accent-tint font-semibold text-accent"
        : "text-muted hover:bg-page hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-heading text-xl font-bold tracking-tight text-ink"
          >
            SkillArena
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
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
                <a
                  href="/#open-challenges"
                  className="rounded-[6px] px-3 py-2 text-sm font-medium text-muted transition-colors duration-150 ease-out hover:bg-page hover:text-ink"
                >
                  Open challenges
                </a>
                <a
                  href="/#how"
                  className="rounded-[6px] px-3 py-2 text-sm font-medium text-muted transition-colors duration-150 ease-out hover:bg-page hover:text-ink"
                >
                  How it works
                </a>
                <NavLink to="/terms" className={navLinkClass}>
                  Terms
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-muted">
                {user.name}{" "}
                <span className="tabular-mono rounded-[6px] border border-line bg-page px-2 py-1 text-xs font-medium uppercase text-ink">
                  {user.role}
                </span>
              </span>
              <Button variant="outline" onClick={handleLogout} className="px-3 py-2">
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost" className="px-3 py-2">
                Log in
              </Button>
              <Button as={Link} to="/register" className="px-4 py-2">
                Create your account
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="min-h-11 rounded-[6px] border border-line px-3 text-sm font-semibold text-ink transition-colors duration-150 ease-out hover:bg-page md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-surface md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {user ? (
              <>
                <Link to="/" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  Home
                </Link>
                <Link to="/dashboard" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  Dashboard
                </Link>
                <Link to="/challenges" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  Challenges
                </Link>
                {user.role === "admin" && (
                  <Link to="/admin" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-semibold text-accent hover:bg-accent-tint">
                    Admin Portal
                  </Link>
                )}
                <div className="mt-2 border-t border-line pt-3">
                  <Button variant="outline" onClick={handleLogout} className="w-full">
                    Log out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <a href="/#open-challenges" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  Open challenges
                </a>
                <a href="/#how" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  How it works
                </a>
                <Link to="/terms" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:bg-page">
                  Terms
                </Link>
                <div className="mt-2 flex flex-col gap-2 border-t border-line pt-3">
                  <Button as={Link} to="/login" variant="outline" onClick={closeMenu} className="w-full">
                    Log in
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu} className="w-full">
                    Create your account
                  </Button>
                </div>
              </>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
