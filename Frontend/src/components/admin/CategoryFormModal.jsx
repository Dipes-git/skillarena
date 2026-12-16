import { useState } from "react";
import { X } from "lucide-react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";

export default function CategoryFormModal({ initialData, onClose, onSave }) {
  const isEditing = Boolean(initialData?.id);
  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    color: initialData?.color || "#005F73",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.name.trim().length < 2) {
      setError("Category name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      await onSave({
        name: form.name.trim(),
        description: form.description.trim(),
        color: form.color.trim(),
      });
    } catch (err) {
      setError(err.message || "Could not save category.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#003844]/50 p-4">
      <div className="w-full max-w-md rounded-[10px] border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-hero-tint/60 px-6 py-4">
          <h2 className="text-base font-bold text-ink">
            {isEditing ? "Edit Category" : "Add Category"}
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
            id="cat-name"
            name="name"
            label="Category Name"
            placeholder="e.g. System Design"
            value={form.name}
            onChange={handleChange}
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cat-desc" className="text-sm font-medium text-ink">
              Description
            </label>
            <textarea
              id="cat-desc"
              name="description"
              rows={3}
              placeholder="Skills covered by this category..."
              value={form.description}
              onChange={handleChange}
              className="rounded-[6px] border border-line bg-surface p-3 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="cat-color" className="text-sm font-medium text-ink">
              Accent Color
            </label>
            <input
              id="cat-color"
              name="color"
              type="color"
              value={form.color}
              onChange={handleChange}
              className="h-10 w-14 cursor-pointer rounded-[6px] border border-line bg-surface p-1"
            />
            <span className="tabular-mono text-xs text-muted">{form.color}</span>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Update Category" : "Create Category"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
