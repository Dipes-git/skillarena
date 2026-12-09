import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import Container from "./Container";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white py-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Shield size={18} className="text-brand-600" />
              <span>SkillArena</span>
            </Link>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-500">
              A structured daily creative challenge platform. Built with React, Express, and PostgreSQL.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/" className="hover:text-brand-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-600">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-brand-600">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-brand-600">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Guidelines
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-500">
              <li>Original Multi-Format Submissions</li>
              <li>Blind Peer Evaluation & Anti-Gaming</li>
              <li>Academic Integrity & Moderation</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} SkillArena. Open source academic project.
        </div>
      </Container>
    </footer>
  );
}
