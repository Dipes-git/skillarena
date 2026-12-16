import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-accent bg-nav py-12 text-teal-100">
      <Container className="flex flex-col justify-between gap-6 text-sm sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-lg font-bold text-white">SkillArena</p>
          <p className="mt-1 text-sm text-teal-100">
            Daily technical challenges and peer evaluation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/" className="transition-colors duration-150 ease-out hover:text-white">
            Home
          </Link>
          <Link to="/login" className="transition-colors duration-150 ease-out hover:text-white">
            Log in
          </Link>
          <Link to="/register" className="transition-colors duration-150 ease-out hover:text-white">
            Create your account
          </Link>
          <Link to="/terms" className="transition-colors duration-150 ease-out hover:text-white">
            Terms and Conditions
          </Link>
          <span className="tabular-mono text-sm text-teal-200">
            &copy; {new Date().getFullYear()} SkillArena
          </span>
        </div>
      </Container>
    </footer>
  );
}
