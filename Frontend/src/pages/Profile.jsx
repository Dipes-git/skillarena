import { useState } from "react";
import Container from "../components/layout/Container";
import Avatar from "../components/ui/Avatar";
import AvatarUploader from "../components/profile/AvatarUploader";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { updateProfile } from "../api/profile";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleSaveDetails(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const data = await updateProfile({ name: name.trim(), bio: bio.trim() });
      updateUser(data.user);
      setNotice("Profile details saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-page">
      <section className="border-b border-line bg-hero-tint py-8 sm:py-10">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar user={user} size="lg" />
            <div>
              <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
                {user.name}
              </h1>
              <p className="mt-1 text-sm text-muted">
                @{user.username} &middot;{" "}
                <span className="font-semibold uppercase text-ink">{user.role}</span>{" "}
                &middot; Joined{" "}
                <span className="tabular-mono text-ink">
                  {new Date(user.created_at).toLocaleString()}
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12">
        <Container>
          {user.role !== "admin" && !user.avatar_url && (
            <div className="mb-6">
              <Alert type="error">
                A profile picture is mandatory for member accounts. Please upload one below.
              </Alert>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-[10px] border border-line bg-surface p-6 lg:col-span-6">
              <h2 className="text-base font-bold text-ink">Profile Picture</h2>
              <p className="mt-1 text-xs text-muted">
                {user.role === "admin"
                  ? "Administrators may optionally set or remove a profile photo."
                  : "Required for all standard SkillArena members."}
              </p>
              <div className="mt-5">
                <AvatarUploader />
              </div>
            </div>

            <div className="rounded-[10px] border border-line bg-surface p-6 lg:col-span-6">
              <h2 className="text-base font-bold text-ink">Account Details</h2>
              <p className="mt-1 text-xs text-muted">
                Update your display name and short bio shown on your submissions.
              </p>

              <form onSubmit={handleSaveDetails} className="mt-5 space-y-4">
                <Alert type="success">{notice}</Alert>
                <Alert type="error">{error}</Alert>

                <Input
                  id="profile-name"
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="profile-bio" className="text-sm font-medium text-ink">
                    Bio
                  </label>
                  <textarea
                    id="profile-bio"
                    rows={3}
                    maxLength={300}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Short note about your skills and focus areas..."
                    className="rounded-[6px] border border-line bg-surface p-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save details"}
                </Button>
              </form>

              <dl className="mt-6 divide-y divide-line border-t border-line pt-4 text-xs">
                <div className="flex items-center justify-between py-2">
                  <dt className="text-muted">Email</dt>
                  <dd className="break-all font-medium text-ink">{user.email}</dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-muted">Role</dt>
                  <dd className="font-semibold uppercase text-ink">{user.role}</dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-muted">Standing</dt>
                  <dd className="tabular-mono font-medium text-ink">
                    {user.points ?? 0} pts &middot; {user.wins ?? 0} wins &middot; {user.streak ?? 0}d streak
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
