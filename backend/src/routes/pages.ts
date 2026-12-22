// What: Answers the HTTP requests GET /pages?category=... (list of pages) and GET /pages/:slug (one page).
// How: Checks the request, asks the page store for the data, and sends it back as JSON.
// No file or data logic lives here.

import { Router } from "express";
import { getPage, listPageSummaries } from "../data/pageStore.ts";

export const pagesRouter = Router();

// Only lowercase letters, digits and dashes. The slug becomes part of a file path,
// so this stops requests like "../../secret" from reaching other files.
const SLUG_PATTERN = /^[a-z0-9-]+$/;

// GET /pages?category=projects → [{ slug, title, summary, thumbnail?, context?, tags? }, ...] in display order
pagesRouter.get("/", async (req, res) => {
  const { category } = req.query;

  // Not a string when it's missing, or repeated (?category=a&category=b gives an array).
  if (typeof category !== "string") {
    res.status(400).json({ error: "category is required, e.g. /pages?category=projects" });
    return;
  }

  const summaries = await listPageSummaries(category);
  if (summaries === null) {
    res.status(404).json({ error: "Category not found" });
    return;
  }

  res.json(summaries);
});

// GET /pages/:slug → one page's full pageInformation
pagesRouter.get("/:slug", async (req, res) => {
  const { slug } = req.params;

  if (!SLUG_PATTERN.test(slug)) {
    res.status(404).json({ error: "Page not found" });
    return;
  }

  const page = await getPage(slug);
  if (page === null) {
    res.status(404).json({ error: "Page not found" });
    return;
  }

  res.json(page);
});
