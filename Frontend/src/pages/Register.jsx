import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  function handleChange(e) {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleAvatarChange(e) {
    const chosen = e.target.files?.[0];
    setErrors((prev) => ({ ...prev, avatar: "" }));

    if (!chosen) {
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      setAvatarFile(null);
      setAvatarPreview("");
      setErrors((prev) => ({ ...prev, avatar: "Choose a JPG, PNG, or WebP image." }));
      return;
    }
    if (chosen.size > MAX_AVATAR_SIZE) {
      setAvatarFile(null);
      setAvatarPreview("");
      setErrors((prev) => ({ ...prev, avatar: "Profile picture must be under 2 MB." }));
      return;
    }

    setAvatarFile(chosen);
    setAvatarPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateRegister(form);
    if (!avatarFile) {
      nextErrors.avatar = "Profile picture is required for member registration.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("username", form.username.trim());
      payload.append("email", form.email.trim());
      payload.append("password", form.password);
      payload.append("avatar", avatarFile);

      await register(payload);
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setServerError(err.message || "Could not create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Register once to submit challenge entries and cast peer votes."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="name"
            name="name"
            label="Full Name"
            placeholder="Alex Rivera"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            id="username"
            name="username"
            label="Username"
            placeholder="alex_craft"
            autoComplete="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
          />
        </div>

        <Input
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="avatar" className="text-sm font-medium text-ink">
            Profile Picture <span className="text-red-700">*</span>
          </label>
          <div className="flex items-center gap-3">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Selected profile preview"
                className="h-12 w-12 shrink-0 rounded-[6px] border border-line object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-line bg-hero-tint text-xs font-semibold text-muted">
                Photo
              </div>
            )}
            <input
              id="avatar"
              name="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
              className="w-full text-xs text-muted file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-[6px] file:border file:border-line file:bg-hero-tint file:px-3 file:text-xs file:font-semibold file:text-ink hover:file:bg-page"
            />
          </div>
          <p className="text-xs text-muted">Mandatory for users. JPG, PNG, or WebP up to 2 MB.</p>
          {errors.avatar && <p className="text-xs text-red-700">{errors.avatar}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Re-enter password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
        </div>

        <div className="flex flex-col gap-1 pt-1">
          <label className="flex items-start gap-2.5 text-xs text-muted">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={form.termsAccepted}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 accent-accent"
            />
            <span>
              I agree to the{" "}
              <Link to="/terms" className="font-semibold text-accent hover:underline">
                Terms and Conditions
              </Link>{" "}
              and SkillArena academic integrity policy.
            </span>
          </label>
          {errors.termsAccepted && (
            <p className="text-xs text-red-700">{errors.termsAccepted}</p>
          )}
        </div>

        <Button type="submit" className="mt-1 w-full" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
