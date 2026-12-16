import { useEffect, useState } from "react";
import { Layers, Pencil, Plus, Shield, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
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

const statusStyles = {
  SUBMISSION: "border-emerald-200 bg-emerald-50 text-emerald-800",
  VOTING: "border-brand-100 bg-brand-50 text-brand-700",
  COMPLETED: "border-slate-200 bg-slate-100 text-slate-700",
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
      setSuccess("Challenge updated successfully.");
    } else {
      await createChallenge(payload);
      setSuccess("New challenge created in PostgreSQL.");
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
      setSuccess("Category updated successfully.");
    } else {
      await createCategory(payload);
      setSuccess("New category created in PostgreSQL.");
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
    <section className="bg-slate-50 py-8 sm:py-12">
      <Container>
        <div className="border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-brand-100 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
            <Shield size={13} />
            <span>RBAC Protected · Admin Only</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Admin Management Portal
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Full Create, Retrieve, Update, and Delete (CRUD) for SkillArena Challenges and
            Categories.
          </p>
        </div>

        {/* Admin Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("challenges");
                setSuccess("");
                setError("");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "challenges"
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Shield size={14} />
              <span>Challenge Management ({challenges.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("categories");
                setSuccess("");
                setError("");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "categories"
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Layers size={14} />
              <span>Category Management ({categories.length})</span>
            </button>
          </div>

          {activeTab === "challenges" ? (
            <Button
              className="min-h-9 gap-1.5 px-3.5 py-1.5 text-xs"
              onClick={() => setChallengeModal({ open: true, data: null })}
            >
              <Plus size={14} />
              <span>Add New Challenge</span>
            </Button>
          ) : (
            <Button
              className="min-h-9 gap-1.5 px-3.5 py-1.5 text-xs"
              onClick={() => setCategoryModal({ open: true, data: null })}
            >
              <Plus size={14} />
              <span>Add New Category</span>
            </Button>
          )}
        </div>

        <div className="mt-5 space-y-2">
          <Alert type="error">{error}</Alert>
          <Alert type="success">{success}</Alert>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-slate-600">Loading admin data from PostgreSQL...</p>
        ) : activeTab === "challenges" ? (
          <Card className="mt-5 overflow-x-auto p-0">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Difficulty</th>
                  <th className="px-5 py-3.5">Points</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {challenges.map((ch) => (
                  <tr key={ch.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-medium text-slate-900">{ch.title}</td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {ch.category_name || "Uncategorized"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{ch.difficulty}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">+{ch.point_value}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${
                          statusStyles[ch.status] || statusStyles.COMPLETED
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
                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil size={12} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteChallenge(ch)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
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
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                      No challenges found. Click &ldquo;Add New Challenge&rdquo; to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
        ) : (
          <Card className="mt-5 overflow-x-auto p-0">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Description</th>
                  <th className="px-5 py-3.5">Challenges</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="font-semibold text-slate-900">{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{cat.description || "—"}</td>
                    <td className="px-5 py-3.5 text-slate-600">{cat.challenge_count ?? 0}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCategoryModal({ open: true, data: cat })}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil size={12} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCategory(cat)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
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
                    <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                      No categories found. Click &ldquo;Add New Category&rdquo; to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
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
  );
}
