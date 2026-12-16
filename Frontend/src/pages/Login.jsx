import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function submitCredentials(identifier, password) {
    setServerError("");
    setSubmitting(true);
    try {
      await login({
        email_or_username: identifier,
        password,
      });
    } catch (err) {
      setServerError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await submitCredentials(form.email.trim(), form.password);
  }

  return (
    <AuthCard
      title="Log in to SkillArena"
      subtitle="Enter your email or username to open your workspace."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {location.state?.registered && (
          <Alert type="success">Account created. You can log in now.</Alert>
        )}
        <Alert type="error">{serverError}</Alert>

        <Input
          id="email"
          name="email"
          type="text"
          label="Email or Username"
          placeholder="alex@skillarena.edu"
          autoComplete="username"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 accent-accent"
            />
            <span>Remember me</span>
          </label>
          <Link to="/terms" className="font-medium text-accent hover:underline">
            Terms &amp; Conditions
          </Link>
        </div>

        <Button type="submit" className="mt-1 w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </Button>

        {/* Demo Account Quick Access */}
        <div className="mt-3 border-t border-line pt-5">
          <p className="text-xs font-semibold text-ink">Demo accounts</p>
          <p className="mt-0.5 text-xs text-muted">
            One-click sign-in for testing standard and admin roles.
          </p>

          <div className="mt-3 divide-y divide-line overflow-hidden rounded-[6px] border border-line">
            <button
              type="button"
              disabled={submitting}
              onClick={() => submitCredentials("alex@skillarena.edu", "Password123!")}
              className="flex w-full cursor-pointer items-center justify-between bg-surface px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-page disabled:opacity-50"
            >
              <div>
                <p className="font-semibold text-ink">Alex Rivera</p>
                <p className="tabular-mono text-[11px] text-muted">alex@skillarena.edu</p>
              </div>
              <span className="tabular-mono font-medium text-accent">user &rarr;</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => submitCredentials("admin@skillarena.edu", "Password123!")}
              className="flex w-full cursor-pointer items-center justify-between bg-surface px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-page disabled:opacity-50"
            >
              <div>
                <p className="font-semibold text-ink">SkillArena Admin</p>
                <p className="tabular-mono text-[11px] text-muted">admin@skillarena.edu</p>
              </div>
              <span className="tabular-mono font-medium text-ink">admin &rarr;</span>
            </button>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}
