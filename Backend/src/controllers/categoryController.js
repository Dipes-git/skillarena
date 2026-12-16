import { AppError } from "../utils/AppError.js";
import { validateCategory } from "../utils/validator.js";
import {
  createCategory,
  deleteCategory,
  findCategoryById,
  listCategories,
  updateCategory,
} from "../models/categoryModel.js";

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid category ID", 400);
  }
  return id;
}

export async function getCategories(req, res) {
  const categories = await listCategories();
  res.json(categories);
}

export async function getCategoryById(req, res) {
  const id = parseId(req.params.id);
  const category = await findCategoryById(id);
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json(category);
}

export async function addCategory(req, res) {
  const validationError = validateCategory(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const category = await createCategory({
    name: req.body.name.trim(),
    description: (req.body.description || "").trim(),
    color: (req.body.color || "#1d4ed8").trim(),
  });
  res.status(201).json({ message: "Category created", category });
}

export async function editCategory(req, res) {
  const id = parseId(req.params.id);
  const validationError = validateCategory(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const category = await updateCategory(id, {
    name: req.body.name.trim(),
    description: (req.body.description || "").trim(),
    color: (req.body.color || "#1d4ed8").trim(),
  });
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category updated", category });
}

export async function removeCategory(req, res) {
  const id = parseId(req.params.id);
  const deleted = await deleteCategory(id);
  if (!deleted) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category deleted", category: deleted });
}
