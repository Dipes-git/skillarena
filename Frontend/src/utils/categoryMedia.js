const CATEGORY_COVERS = {
  code: {
    src: "/gallery/arena-code.jpg",
    alt: "Minimalist developer workstation with code editor and UI sketch notebook",
  },
  design: {
    src: "/gallery/arena-design.jpg",
    alt: "Printed web wireframe sheets and marine-teal swatch cards on a studio desk",
  },
  writing: {
    src: "/gallery/cat-writing.jpg",
    alt: "Compact mechanical keyboard beside an open linen notebook and pen",
  },
  photo: {
    src: "/gallery/cat-photo.jpg",
    alt: "Matte black camera resting beside black-and-white architectural contact sheets",
  },
};

const DEFAULT_COVER = {
  src: "/gallery/hero-arena.jpg",
  alt: "Sunlit software design studio desk with an open laptop and layout notes",
};

export function getCategoryCover(categoryName) {
  const key = (categoryName || "").trim().toLowerCase();
  if (CATEGORY_COVERS[key]) return CATEGORY_COVERS[key];
  if (key.includes("code") || key.includes("dev") || key.includes("system")) {
    return CATEGORY_COVERS.code;
  }
  if (key.includes("design") || key.includes("ui") || key.includes("ux")) {
    return CATEGORY_COVERS.design;
  }
  if (key.includes("writ") || key.includes("doc") || key.includes("copy")) {
    return CATEGORY_COVERS.writing;
  }
  if (key.includes("photo") || key.includes("camera") || key.includes("visual")) {
    return CATEGORY_COVERS.photo;
  }
  return DEFAULT_COVER;
}
