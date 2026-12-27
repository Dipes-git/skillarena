import { api } from "./client";

export function getSubmissions({ mine = false, challengeId = null } = {}) {
  const params = new URLSearchParams();
  if (mine) params.set("mine", "true");
  if (challengeId) params.set("challenge_id", String(challengeId));
  const query = params.toString();
  return api(`/submissions${query ? `?${query}` : ""}`);
}

export function createSubmission(formData) {
  return api("/submissions", { method: "POST", body: formData });
}

export function updateSubmission(id, formData) {
  return api(`/submissions/${id}`, { method: "PUT", body: formData });
}

export function deleteSubmission(id) {
  return api(`/submissions/${id}`, { method: "DELETE" });
}
