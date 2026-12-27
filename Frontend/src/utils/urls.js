import { API_URL, SERVER_URL } from "../api/client";

export function uploadUrl(relativePath) {
  if (!relativePath) return "";
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const cleaned = relativePath.replace(/^\/+/, "").replace(/^uploads\//, "");
  return `${SERVER_URL}/uploads/${cleaned}`;
}

export function challengeBriefUrl(challengeId) {
  return `${API_URL}/challenges/${challengeId}/brief`;
}
