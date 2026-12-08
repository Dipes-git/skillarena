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
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setSuccessMsg("");

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email_or_username: form.email.trim(),
          password: form.password,
        }),
      });
      setSuccessMsg(`Signed in as @${data.user.username}. Session cookie set.`);
    } catch (err) {
      setServerError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to your SkillArena account"
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-brand-600 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>
        <Alert type="success">{successMsg}</Alert>

        <Input
          id="email"
          name="email"
          type="text"
          label="Email or username"
          placeholder="you@example.com or alex_craft"
          autoComplete="username"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </Button>

        <p className="text-center text-xs text-slate-500">
          By logging in, you agree to abide by the{" "}
          <Link to="/terms" className="font-medium text-brand-600 hover:underline">
            Terms and Conditions
          </Link>
          .
        </p>
      </form>
    </AuthCard>
  );
}
