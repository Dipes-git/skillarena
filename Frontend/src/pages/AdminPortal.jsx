import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import ChallengeFormModal from "../components/admin/ChallengeFormModal";
import CategoryFormModal from "../components/admin/CategoryFormModal";
import {
  createChallenge,
  deleteChallenge,
  getChallenges,
  updateChallenge,
} from "../api/challenges";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../api/categories";

const statusTextStyles = {
  SUBMISSION: "text-teal-700",
  VOTING: "text-amber-700",
  COMPLETED: "text-muted",
};

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState("challenges");
  const [challenges, setChallenges] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [challengeModal, setChallengeModal] = useState({ open: false, data: null });
  const [categoryModal, setCategoryModal] = useState({ open: false, data: null });

  async function loadAll() {
    setError("");
    try {
      const [challengeRows, categoryRows] = await Promise.all([
        getChallenges(),
        getCategories(),
      ]);
      setChallenges(challengeRows);
      setCategories(categoryRows);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.all([getChallenges(), getCategories()])
      .then(([challengeRows, categoryRows]) => {
        setChallenges(challengeRows);
        setCategories(categoryRows);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSaveChallenge(payload) {
    setError("");
    setSuccess("");
    if (challengeModal.data?.id) {
      await updateChallenge(challengeModal.data.id, payload);
      setSuccess("Challenge updated.");
    } else {
      await createChallenge(payload);
      setSuccess("Challenge created.");
    }
    setChallengeModal({ open: false, data: null });
    await loadAll();
  }

  async function handleDeleteChallenge(challenge) {
    setError("");
    setSuccess("");
    try {
      await deleteChallenge(challenge.id);
      setSuccess(`Deleted challenge "${challenge.title}".`);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSaveCategory(payload) {
    setError("");
    setSuccess("");
    if (categoryModal.data?.id) {
      await updateCategory(categoryModal.data.id, payload);
      setSuccess("Category updated.");
    } else {
      await createCategory(payload);
      setSuccess("Category created.");
    }
    setCategoryModal({ open: false, data: null });
    await loadAll();
  }

  async function handleDeleteCategory(category) {
    setError("");
    setSuccess("");
    try {
      await deleteCategory(category.id);
      setSuccess(`Deleted category "${category.name}".`);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="bg-page">
      {/* Header Band */}
      <section className="border-b border-line bg-hero-tint py-8 sm:py-10">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
                Admin Portal
              </h1>
              <p className="mt-1 text-sm text-muted">
                Administrator workspace for creating, updating, and removing challenges and
                categories.
              </p>
            </div>

            {activeTab === "challenges" ? (
              <Button
                className="gap-1.5"
                onClick={() => setChallengeModal({ open: true, data: null })}
              >
                <Plus size={15} />
                <span>Add Challenge</span>
              </Button>
            ) : (
              <Button
                className="gap-1.5"
                onClick={() => setCategoryModal({ open: true, data: null })}
              >
                <Plus size={15} />
                <span>Add Category</span>
              </Button>
            )}
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container>
          {/* Underline Tabs */}
          <div className="flex flex-wrap gap-6 border-b border-line" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "challenges"}
              onClick={() => {
                setActiveTab("challenges");
                setSuccess("");
                setError("");
              }}
              className={`cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
                activeTab === "challenges"
                  ? "border-accent font-semibold text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              Challenges ({challenges.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "categories"}
              onClick={() => {
                setActiveTab("categories");
                setSuccess("");
                setError("");
              }}
              className={`cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
                activeTab === "categories"
                  ? "border-accent font-semibold text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              Categories ({categories.length})
            </button>
          </div>

          {(error || success) && (
            <div className="mt-5 space-y-2">
              <Alert type="error">{error}</Alert>
              <Alert type="success">{success}</Alert>
            </div>
          )}

          {loading ? (
            <p className="mt-8 text-sm text-muted">Loading records from PostgreSQL...</p>
          ) : activeTab === "challenges" ? (
            <div className="mt-6 overflow-x-auto rounded-[10px] border border-line bg-surface">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#003844] text-xs font-semibold text-white">
                  <tr>
                    <th className="px-5 py-3.5">Title</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Difficulty</th>
                    <th className="px-5 py-3.5">Points</th>
                    <th className="px-5 py-3.5">Phase</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {challenges.map((ch) => (
                    <tr key={ch.id} className="hover:bg-page/60">
                      <td className="px-5 py-3.5 font-semibold text-ink">{ch.title}</td>
                      <td className="px-5 py-3.5 text-muted">
                        {ch.category_name || "Uncategorized"}
                      </td>
                      <td className="px-5 py-3.5 text-muted">{ch.difficulty}</td>
                      <td className="tabular-mono px-5 py-3.5 font-medium text-ink">
                        +{ch.point_value}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`tabular-mono text-xs font-semibold ${
                            statusTextStyles[ch.status] || statusTextStyles.COMPLETED
                          }`}
                        >
                          {ch.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setChallengeModal({ open: true, data: ch })}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page"
                          >
                            <Pencil size={12} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteChallenge(ch)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {challenges.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-muted">
                        No challenges found. Click Add Challenge to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-[10px] border border-line bg-surface">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#003844] text-xs font-semibold text-white">
                  <tr>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Description</th>
                    <th className="px-5 py-3.5">Challenges</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {categories.map((cat) => (
                    <tr
                      key={cat.id}
                      style={{ borderLeftColor: cat.color || "#005F73" }}
                      className="border-l-4 hover:bg-page/60"
                    >
                      <td className="px-5 py-3.5 font-semibold text-ink">{cat.name}</td>
                      <td className="px-5 py-3.5 text-muted">{cat.description || "-"}</td>
                      <td className="tabular-mono px-5 py-3.5 text-muted">
                        {cat.challenge_count ?? 0}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setCategoryModal({ open: true, data: cat })}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page"
                          >
                            <Pencil size={12} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {categories.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-5 py-8 text-center text-muted">
                        No categories found. Click Add Category to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {challengeModal.open && (
            <ChallengeFormModal
              initialData={challengeModal.data}
              categories={categories}
              onClose={() => setChallengeModal({ open: false, data: null })}
              onSave={handleSaveChallenge}
            />
          )}

          {categoryModal.open && (
            <CategoryFormModal
              initialData={categoryModal.data}
              onClose={() => setCategoryModal({ open: false, data: null })}
              onSave={handleSaveCategory}
            />
          )}
        </Container>
      </section>
    </div>
  );
}
