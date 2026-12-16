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
    color: initialData?.color || "#1d4ed8",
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            {isEditing ? "Edit Category" : "Add New Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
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
            <label htmlFor="cat-desc" className="text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="cat-desc"
              name="description"
              rows={3}
              placeholder="Skills covered by this category..."
              value={form.description}
              onChange={handleChange}
              className="rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="cat-color" className="text-sm font-medium text-slate-700">
              Badge Color
            </label>
            <input
              id="cat-color"
              name="color"
              type="color"
              value={form.color}
              onChange={handleChange}
              className="h-10 w-14 cursor-pointer rounded-md border border-slate-300 bg-white p-1"
            />
            <span className="font-mono text-xs text-slate-500">{form.color}</span>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-slate-200 pt-4">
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
