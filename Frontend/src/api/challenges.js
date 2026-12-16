import { api } from "./client";

export function getChallenges() {
  return api("/challenges");
}

export function getChallengeById(id) {
  return api(`/challenges/${id}`);
}

export function createChallenge(payload) {
  return api("/challenges", { method: "POST", body: payload });
}

export function updateChallenge(id, payload) {
  return api(`/challenges/${id}`, { method: "PUT", body: payload });
}

export function deleteChallenge(id) {
  return api(`/challenges/${id}`, { method: "DELETE" });
}
