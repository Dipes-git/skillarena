import { useState } from "react";
import { X } from "lucide-react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";

const fieldClass =
  "min-h-11 rounded-[6px] border border-line bg-surface px-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function ChallengeFormModal({
  initialData,
  categories,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialData?.id);
  const [form, setForm] = useState({
    title: initialData?.title || "",
    category_id: initialData?.category_id || (categories[0]?.id ?? ""),
    description: initialData?.description || "",
    rules: initialData?.rules || "",
    difficulty: initialData?.difficulty || "Intermediate",
    point_value: initialData?.point_value ?? 15,
    status: initialData?.status || "SUBMISSION",
    deadline_hours: initialData?.deadline_hours ?? 24,
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.title.trim().length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }
    if (form.description.trim().length < 10) {
      setError("Description must be at least 10 characters.");
      return;
    }

    setSaving(true);
    try {
      await onSave({
        title: form.title.trim(),
        category_id: form.category_id ? Number(form.category_id) : null,
        description: form.description.trim(),
        rules: form.rules.trim(),
        difficulty: form.difficulty,
        point_value: Number(form.point_value),
        status: form.status,
        deadline_hours: Number(form.deadline_hours),
      });
    } catch (err) {
      setError(err.message || "Could not save challenge.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#003844]/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[10px] border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-hero-tint/60 px-6 py-4">
          <h2 className="text-base font-bold text-ink">
            {isEditing ? "Edit Challenge" : "Add Challenge"}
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

          <Input
            id="ch-title"
            name="title"
            label="Challenge Title"
            placeholder="e.g. Build an Accessible Data Table"
            value={form.title}
            onChange={handleChange}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="ch-category" className="text-sm font-medium text-ink">
                Category
              </label>
              <select
                id="ch-category"
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="">Uncategorized</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="ch-difficulty" className="text-sm font-medium text-ink">
                Difficulty
              </label>
              <select
                id="ch-difficulty"
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              id="ch-points"
              name="point_value"
              type="number"
              min="1"
              max="1000"
              label="Points"
              value={form.point_value}
              onChange={handleChange}
            />
            <Input
              id="ch-deadline"
              name="deadline_hours"
              type="number"
              min="0"
              max="720"
              label="Deadline (hours)"
              value={form.deadline_hours}
              onChange={handleChange}
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="ch-status" className="text-sm font-medium text-ink">
                Phase Status
              </label>
              <select
                id="ch-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="SUBMISSION">SUBMISSION</option>
                <option value="VOTING">VOTING</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ch-desc" className="text-sm font-medium text-ink">
              Description
            </label>
            <textarea
              id="ch-desc"
              name="description"
              rows={3}
              placeholder="Explain what participants should build or design..."
              value={form.description}
              onChange={handleChange}
              className="rounded-[6px] border border-line bg-surface p-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ch-rules" className="text-sm font-medium text-ink">
              Rules &amp; Constraints
            </label>
            <textarea
              id="ch-rules"
              name="rules"
              rows={2}
              placeholder="Submission format, resolution, or technical constraints..."
              value={form.rules}
              onChange={handleChange}
              className="rounded-[6px] border border-line bg-surface p-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex justify-end gap-2.5 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Update Challenge" : "Create Challenge"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
