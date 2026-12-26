import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Container from "./Container";
import Avatar from "../ui/Avatar";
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
        ? "bg-white font-semibold text-nav"
        : "text-teal-100 hover:bg-accent hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-accent bg-nav text-white">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-heading text-xl font-bold tracking-tight text-white"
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
                <NavLink to="/submissions" className={navLinkClass}>
                  Submissions
                </NavLink>
                <NavLink to="/profile" className={navLinkClass}>
                  Profile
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
                  href="/#studio"
                  className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 transition-colors duration-150 ease-out hover:bg-accent hover:text-white"
                >
                  Studio
                </a>
                <a
                  href="/#open-challenges"
                  className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 transition-colors duration-150 ease-out hover:bg-accent hover:text-white"
                >
                  Open challenges
                </a>
                <a
                  href="/#how"
                  className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 transition-colors duration-150 ease-out hover:bg-accent hover:text-white"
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
              <Link
                to="/profile"
                className="flex items-center gap-2.5 rounded-[6px] px-2 py-1 text-sm text-teal-100 transition-colors hover:bg-accent hover:text-white"
              >
                <Avatar user={user} size="sm" className="border-white/25" />
                <span>
                  {user.name}{" "}
                  <span className="tabular-mono text-xs text-teal-200/80">
                    ({user.role})
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="min-h-10 cursor-pointer rounded-[6px] border border-teal-200/40 bg-transparent px-3 py-1.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-accent"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex min-h-11 items-center rounded-[6px] px-3 py-2 text-sm font-semibold text-teal-100 transition-colors duration-150 ease-out hover:bg-accent hover:text-white"
              >
                Log in
              </Link>
              <Button
                as={Link}
                to="/register"
                variant="light"
                className="px-4 py-2 text-nav hover:bg-accent-tint"
              >
                Create your account
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="min-h-11 rounded-[6px] border border-teal-200/40 px-3 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-accent md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-accent bg-nav md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {user ? (
              <>
                <Link to="/" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Home
                </Link>
                <Link to="/dashboard" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Dashboard
                </Link>
                <Link to="/challenges" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Challenges
                </Link>
                <Link to="/submissions" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Submissions
                </Link>
                <Link to="/profile" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Profile
                </Link>
                {user.role === "admin" && (
                  <Link to="/admin" onClick={closeMenu} className="rounded-[6px] bg-white px-3 py-2 text-sm font-semibold text-nav">
                    Admin Portal
                  </Link>
                )}
                <div className="mt-2 border-t border-accent pt-3">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="min-h-11 w-full rounded-[6px] border border-teal-200/40 px-4 py-2 text-sm font-semibold text-white hover:bg-accent"
                  >
                    Log out
                  </button>
                </div>
              </>
            ) : (
              <>
                <a href="/#studio" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Studio
                </a>
                <a href="/#open-challenges" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Open challenges
                </a>
                <a href="/#how" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  How it works
                </a>
                <Link to="/terms" onClick={closeMenu} className="rounded-[6px] px-3 py-2 text-sm font-medium text-teal-100 hover:bg-accent hover:text-white">
                  Terms
                </Link>
                <div className="mt-2 flex flex-col gap-2 border-t border-accent pt-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[6px] border border-teal-200/40 px-4 py-2 text-sm font-semibold text-white hover:bg-accent"
                  >
                    Log in
                  </Link>
                  <Button as={Link} to="/register" variant="light" onClick={closeMenu} className="w-full text-nav">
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
