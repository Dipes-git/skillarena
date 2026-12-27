import { useEffect, useState } from "react";
import { FileText, Pencil, Plus, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Avatar from "../components/ui/Avatar";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import SubmissionFormModal from "../components/submissions/SubmissionFormModal";
import { useAuth } from "../hooks/useAuth";
import { getChallenges } from "../api/challenges";
import {
  createSubmission,
  deleteSubmission,
  getSubmissions,
  updateSubmission,
} from "../api/submissions";
import { uploadUrl } from "../utils/urls";
import { getCategoryCover } from "../utils/categoryMedia";

export default function Submissions() {
  const { user } = useAuth();
  const [scope, setScope] = useState("mine");
  const [submissions, setSubmissions] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [modal, setModal] = useState({ open: false, data: null });

  async function loadAll(currentScope = scope) {
    setError("");
    try {
      const [subRows, chRows] = await Promise.all([
        getSubmissions({ mine: currentScope === "mine" }),
        getChallenges(),
      ]);
      setSubmissions(subRows);
      setChallenges(chRows);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.all([getSubmissions({ mine: scope === "mine" }), getChallenges()])
      .then(([subRows, chRows]) => {
        setSubmissions(subRows);
        setChallenges(chRows);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [scope]);

  async function handleSave(formData) {
    setError("");
    setSuccess("");
    if (modal.data?.id) {
      await updateSubmission(modal.data.id, formData);
      setSuccess("Submission updated.");
    } else {
      await createSubmission(formData);
      setSuccess("Submission published.");
    }
    setModal({ open: false, data: null });
    await loadAll();
  }

  async function handleDelete(item) {
    setError("");
    setSuccess("");
    try {
      await deleteSubmission(item.id);
      setSuccess(`Deleted "${item.title}".`);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="bg-page">
      <section className="border-b border-line bg-hero-tint py-8 sm:py-10">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
                Challenge Submissions
              </h1>
              <p className="mt-1 text-sm text-muted">
                Submit entries with uploaded images or PDFs, edit your work, and review community
                deliverables.
              </p>
            </div>

            <Button
              className="gap-1.5"
              disabled={challenges.length === 0}
              onClick={() => setModal({ open: true, data: null })}
            >
              <Plus size={15} />
              <span>New Submission</span>
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12">
        <Container>
          <div className="flex flex-wrap gap-6 border-b border-line" role="tablist">
            {[
              { key: "mine", label: "My Submissions" },
              { key: "all", label: "All Community Entries" },
            ].map((tab) => {
              const active = scope === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setScope(tab.key);
                    setSuccess("");
                    setError("");
                  }}
                  className={`cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
                    active
                      ? "border-accent font-semibold text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(error || success) && (
            <div className="mt-5 space-y-2">
              <Alert type="error">{error}</Alert>
              <Alert type="success">{success}</Alert>
            </div>
          )}

          {loading ? (
            <p className="mt-8 text-sm text-muted">Loading submissions from PostgreSQL...</p>
          ) : submissions.length === 0 ? (
            <div className="mt-6 grid items-center gap-6 overflow-hidden rounded-[10px] border border-line bg-surface p-6 md:grid-cols-12">
              <img
                src="/gallery/arena-review.jpg"
                alt="Designers reviewing a project layout together in a sunlit studio"
                width="640"
                height="420"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-[6px] border border-line bg-hero-tint object-cover md:col-span-5"
              />
              <div className="md:col-span-7">
                <p className="text-lg font-bold text-ink">No submissions published yet</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {scope === "mine"
                    ? "Pick an active brief, attach your image or PDF deliverable, and publish your first entry for peer review."
                    : "No community entries have been published yet. Be the first member to submit."}
                </p>
                <Button
                  className="mt-5 gap-1.5"
                  disabled={challenges.length === 0}
                  onClick={() => setModal({ open: true, data: null })}
                >
                  <Plus size={15} />
                  <span>New Submission</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {submissions.map((item) => {
                const canManage = item.user_id === user.id || user.role === "admin";
                const isPdf = item.media_url?.toLowerCase().endsWith(".pdf");
                const cover = getCategoryCover(item.category_name);
                const cardImageSrc =
                  item.media_url && !isPdf ? uploadUrl(item.media_url) : cover.src;
                const cardImageAlt =
                  item.media_url && !isPdf ? item.title : cover.alt;

                return (
                  <article
                    key={item.id}
                    style={{ borderLeftColor: item.category_color || "#005F73" }}
                    className="flex flex-col overflow-hidden rounded-[10px] border border-line border-l-4 bg-surface"
                  >
                    <img
                      src={cardImageSrc}
                      alt={cardImageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full border-b border-line bg-hero-tint object-cover"
                    />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-muted">
                        <span className="font-semibold text-ink">
                          {item.category_name || "General"}
                        </span>
                        <span className="tabular-mono">{item.media_type}</span>
                      </div>

                      <h2 className="mt-2 text-base font-bold text-ink">{item.title}</h2>
                      <p className="mt-0.5 text-xs text-accent">{item.challenge_title}</p>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      {item.code_content && (
                        <pre className="tabular-mono mt-3 max-h-28 overflow-auto rounded-[6px] border border-line bg-page p-3 text-xs text-ink">
                          {item.code_content}
                        </pre>
                      )}

                      {item.media_url && isPdf && (
                        <a
                          href={uploadUrl(item.media_url)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                        >
                          <FileText size={14} />
                          Open uploaded PDF deliverable
                        </a>
                      )}

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Avatar
                            user={{
                              name: item.author_name,
                              username: item.author_username,
                              avatar_url: item.author_avatar_url,
                            }}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-ink">
                              @{item.author_username}
                            </p>
                            <p className="tabular-mono text-[11px] text-muted">
                              {new Date(item.updated_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {canManage && (
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setModal({ open: true, data: item })}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-page"
                            >
                              <Pencil size={12} />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                            >
                              <Trash2 size={12} />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {modal.open && (
            <SubmissionFormModal
              initialData={modal.data}
              challenges={challenges}
              onClose={() => setModal({ open: false, data: null })}
              onSave={handleSave}
            />
          )}
        </Container>
      </section>
    </div>
  );
}
