import { api } from "./client";

export function getUsers() {
  return api("/users");
}

export function updateUser(id, payload) {
  return api(`/users/${id}`, { method: "PUT", body: payload });
}

export function deleteUser(id) {
  return api(`/users/${id}`, { method: "DELETE" });
}
