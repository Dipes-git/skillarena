import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { useAuth } from "../../hooks/useAuth";
import { removeAvatar, uploadAvatar } from "../../api/profile";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function AvatarUploader() {
  const { user, updateUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function clearFile() {
    setFile(null);
    setPreview("");
  }

  function handleChoose(e) {
    const chosen = e.target.files?.[0];
    setError("");
    setNotice("");

    if (!chosen) {
      clearFile();
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      clearFile();
      setError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      clearFile();
      setError("Image must be smaller than 2 MB.");
      return;
    }

    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const form = new FormData();
      form.append("avatar", file);
      const data = await uploadAvatar(form);
      updateUser(data.user);
      clearFile();
      setInputKey((k) => k + 1);
      setNotice("Profile picture updated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await removeAvatar();
      updateUser(data.user);
      setNotice("Profile picture removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Alert type="success">{notice}</Alert>
      <Alert type="error">{error}</Alert>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {preview ? (
          <img
            src={preview}
            alt="Preview of chosen profile picture"
            className="h-24 w-24 shrink-0 rounded-[8px] border-2 border-accent object-cover"
          />
        ) : (
          <Avatar user={user} size="lg" />
        )}

        <div className="min-w-0 flex-1">
          <input
            key={inputKey}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChoose}
            aria-label="Choose a profile picture"
            className="w-full text-sm text-muted file:mr-4 file:min-h-10 file:cursor-pointer file:rounded-[6px] file:border file:border-line file:bg-hero-tint file:px-4 file:text-xs file:font-semibold file:text-ink hover:file:bg-page"
          />
          <p className="mt-2 text-xs text-muted">
            {isAdmin
              ? "Optional for administrator accounts. JPG, PNG, or WebP up to 2 MB."
              : "Mandatory for member accounts. Upload a new JPG, PNG, or WebP (max 2 MB) to replace your current picture."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleUpload} disabled={!file || busy}>
          {busy ? "Uploading..." : user?.avatar_url ? "Replace picture" : "Upload picture"}
        </Button>

        {isAdmin && user?.avatar_url && (
          <Button variant="outline" onClick={handleRemove} disabled={busy}>
            Remove picture
          </Button>
        )}
      </div>
    </div>
  );
}
