import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface py-8">
      <Container className="flex flex-col justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
        <div>
          <p className="font-heading font-bold text-ink">SkillArena</p>
          <p className="mt-1 text-sm text-muted">
            Daily technical challenges and peer evaluation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/" className="transition-colors duration-150 ease-out hover:text-ink">
            Home
          </Link>
          <Link to="/login" className="transition-colors duration-150 ease-out hover:text-ink">
            Log in
          </Link>
          <Link to="/register" className="transition-colors duration-150 ease-out hover:text-ink">
            Create your account
          </Link>
          <Link to="/terms" className="transition-colors duration-150 ease-out hover:text-ink">
            Terms and Conditions
          </Link>
          <span className="tabular-mono text-sm">&copy; {new Date().getFullYear()} SkillArena</span>
        </div>
      </Container>
    </footer>
  );
}
