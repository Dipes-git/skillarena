import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { uploadUrl } from "../../utils/urls";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_SIZE = 5 * 1024 * 1024;

const selectClass =
  "min-h-11 rounded-[6px] border border-line bg-surface px-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function SubmissionFormModal({
  initialData,
  challenges,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialData?.id);
  const [form, setForm] = useState({
    challenge_id: initialData?.challenge_id || (challenges[0]?.id ?? ""),
    title: initialData?.title || "",
    media_type: initialData?.media_type || "IMAGE",
    description: initialData?.description || "",
    code_content: initialData?.code_content || "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFileChange(e) {
    const chosen = e.target.files?.[0];
    setError("");
    if (!chosen) {
      setFile(null);
      setPreview("");
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      setFile(null);
      setPreview("");
      setError("Upload a JPG, PNG, WebP image, or PDF document.");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setFile(null);
      setPreview("");
      setError("Uploaded file must be smaller than 5 MB.");
      return;
    }
    setFile(chosen);
    setPreview(chosen.type.startsWith("image/") ? URL.createObjectURL(chosen) : "");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!isEditing && !form.challenge_id) {
      setError("Please select a challenge.");
      return;
    }
    if (form.title.trim().length < 3) {
      setError("Submission title must be at least 3 characters.");
      return;
    }
    if (form.description.trim().length < 10) {
      setError("Description must be at least 10 characters.");
      return;
    }

    setSaving(true);
    try {
      const payload = new FormData();
      if (!isEditing) {
        payload.append("challenge_id", String(form.challenge_id));
      }
      payload.append("title", form.title.trim());
      payload.append("media_type", form.media_type);
      payload.append("description", form.description.trim());
      payload.append("code_content", form.code_content.trim());
      if (file) {
        payload.append("file", file);
      }

      await onSave(payload);
    } catch (err) {
      setError(err.message || "Could not save submission.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#003844]/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[10px] border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-hero-tint/60 px-6 py-4">
          <h2 className="text-base font-bold text-ink">
            {isEditing ? "Edit Submission" : "Submit Challenge Entry"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[6px] p-1 text-muted hover:bg-page hover:text-ink"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <Alert>{error}</Alert>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="sub-challenge" className="text-sm font-medium text-ink">
                Challenge
              </label>
              <select
                id="sub-challenge"
                name="challenge_id"
                value={form.challenge_id}
                onChange={handleChange}
                disabled={isEditing}
                className={`${selectClass} disabled:bg-page disabled:text-muted`}
              >
                {challenges.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.title} ({ch.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="sub-type" className="text-sm font-medium text-ink">
                Submission Format
              </label>
              <select
                id="sub-type"
                name="media_type"
                value={form.media_type}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="IMAGE">Design / Visual Attachment</option>
                <option value="CODE">Code Implementation</option>
                <option value="TEXT">Written / Case Study</option>
              </select>
            </div>
          </div>

          <Input
            id="sub-title"
            name="title"
            label="Entry Title"
            placeholder="e.g. Keyboard-First Dual Range Slider"
            value={form.title}
            onChange={handleChange}
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sub-desc" className="text-sm font-medium text-ink">
              Rationale &amp; Overview
            </label>
            <textarea
              id="sub-desc"
              name="description"
              rows={3}
              placeholder="Explain your approach, trade-offs, and how your entry meets the brief..."
              value={form.description}
              onChange={handleChange}
              className="rounded-[6px] border border-line bg-surface p-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sub-code" className="text-sm font-medium text-ink">
              Code Snippet or Technical Notes (optional)
            </label>
            <textarea
              id="sub-code"
              name="code_content"
              rows={3}
              placeholder="Paste key code excerpt or implementation notes..."
              value={form.code_content}
              onChange={handleChange}
              className="tabular-mono rounded-[6px] border border-line bg-page p-3 text-xs text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sub-file" className="text-sm font-medium text-ink">
              Upload Deliverable (JPG, PNG, WebP, or PDF &middot; max 5 MB)
            </label>
            <input
              id="sub-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={handleFileChange}
              className="w-full text-xs text-muted file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-[6px] file:border file:border-line file:bg-hero-tint file:px-3 file:text-xs file:font-semibold file:text-ink hover:file:bg-page"
            />
            {preview && (
              <img
                src={preview}
                alt="Selected submission preview"
                className="mt-2 max-h-40 w-auto rounded-[6px] border border-line object-cover"
              />
            )}
            {!preview && isEditing && initialData?.media_url && (
              <p className="text-xs text-muted">
                Current file:{" "}
                <a
                  href={uploadUrl(initialData.media_url)}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent hover:underline"
                >
                  View current attachment
                </a>
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2.5 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Update Entry" : "Publish Entry"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
