import { api } from "./client";

export function getCategories() {
  return api("/categories");
}

export function createCategory(payload) {
  return api("/categories", { method: "POST", body: payload });
}

export function updateCategory(id, payload) {
  return api(`/categories/${id}`, { method: "PUT", body: payload });
}

export function deleteCategory(id) {
  return api(`/categories/${id}`, { method: "DELETE" });
}
