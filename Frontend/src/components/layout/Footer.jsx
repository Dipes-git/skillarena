import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-600 sm:flex-row sm:text-left">
        <p>SkillArena — Developer Skill Assessment & Peer Evaluation Platform</p>
        <div className="flex items-center gap-6">
          <Link to="/terms" className="hover:text-brand-600">
            Terms & Conditions
          </Link>
          <Link to="/login" className="hover:text-brand-600">
            Log in
          </Link>
          <Link to="/register" className="hover:text-brand-600">
            Register
          </Link>
          <span>&copy; {year} SkillArena</span>
        </div>
      </Container>
    </footer>
  );
}
