// What: Answers the HTTP requests GET /pages (list of pages) and GET /pages/:slug (one page).
// How: Checks the request, asks the page store for the data, and sends it back as JSON.
// No file or data logic lives here.

import { Router } from "express";
import { getPage, listPageSummaries } from "../data/pageStore.ts";

export const pagesRouter = Router();

// Only lowercase letters, digits and dashes. The slug becomes part of a file path,
// so this stops requests like "../../secret" from reaching other files.
const SLUG_PATTERN = /^[a-z0-9-]+$/;

// GET /pages → [{ slug, title }, ...] in display order
pagesRouter.get("/", async (req, res) => {
  res.json(await listPageSummaries());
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
