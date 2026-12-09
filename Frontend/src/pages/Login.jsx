import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { validateLogin } from "../utils/validators";
import { apiRequest } from "../api/client";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function submitCredentials(identifier, password) {
    setServerError("");
    setSuccessMsg("");
    setSubmitting(true);
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email_or_username: identifier,
          password,
        }),
      });
      setSuccessMsg(`Signed in as @${data.user.username} (${data.user.role}).`);
    } catch (err) {
      setServerError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setSuccessMsg("");

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await submitCredentials(form.email.trim(), form.password);
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Enter your credentials to access your challenges"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>
        <Alert type="success">{successMsg}</Alert>

        <Input
          id="email"
          name="email"
          type="text"
          label="Email Address"
          placeholder="you@example.com"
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
          <label className="flex items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 accent-brand-600"
            />
            <span>Remember me</span>
          </label>
          <Link to="/terms" className="font-medium text-brand-600 hover:underline">
            Terms &amp; Conditions
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </Button>

        <div className="mt-2 border-t border-slate-200 pt-4">
          <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Demo Quick Access
          </p>
          <div className="mt-2.5 flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-9 w-full py-1.5 text-xs"
              disabled={submitting}
              onClick={() => submitCredentials("alex@skillarena.edu", "Password123!")}
            >
              Login as Normal User (Alex)
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-9 w-full border-red-200 py-1.5 text-xs text-red-700 hover:bg-red-50"
              disabled={submitting}
              onClick={() => submitCredentials("admin@skillarena.edu", "Password123!")}
            >
              Login as Administrator (Admin)
            </Button>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}
