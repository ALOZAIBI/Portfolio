// What: Loads page data (pageInformation) for the routes.
// How: Reads the ordered slug list of each category from data/page_categories.json and each page
// from data/page-informations/<slug>.json. Categories only decide which pages are in lists.
// Texts stored as Markdown files in data/page-texts are put into the page before it is returned.
// The only file that knows page data lives in JSON and Markdown files. If we move to a database later,
// this file changes and the routes that call these functions stay the same.

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ContentItem, PageInformation, PageSummary, StoredPageInformation, StoredTextItem } from "../types/pageInformation.ts";

// Resolve paths from this file's location, not from the folder `node` was started in.
const DATA_DIR = path.join(import.meta.dirname, "..", "..", "data");
const CATEGORIES_FILE = path.join(DATA_DIR, "page_categories.json");
const PAGES_DIR = path.join(DATA_DIR, "page-informations");
const TEXTS_DIR = path.join(DATA_DIR, "page-texts");

/** Category name → slugs in display order, most important first. */
type PageCategories = Record<string, string[]>;

async function readCategories(): Promise<PageCategories> {
  const raw = await readFile(CATEGORIES_FILE, "utf-8");
  return JSON.parse(raw) as PageCategories;
}

/** One page's JSON file as it is stored, or null if it doesn't exist. */
async function readStoredPage(slug: string): Promise<StoredPageInformation | null> {
  try {
    const raw = await readFile(path.join(PAGES_DIR, `${slug}.json`), "utf-8");
    return JSON.parse(raw) as StoredPageInformation;
  } catch (error) {
    // ENOENT = "file not found": treat as a missing page. Anything else is a real error.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

/** Turns a text item that has a `src` into one that has the file's text. Other items are unchanged. */
async function loadText(item: ContentItem | StoredTextItem): Promise<ContentItem> {
  if (item.type === "text" && "src" in item) {
    // A missing file throws: it's a mistake in the page's JSON, so it should be noticed.
    const text = await readFile(path.join(TEXTS_DIR, item.src), "utf-8");
    return { type: "text", text };
  }
  return item;
}

/**
 * One page's full data, or null if its JSON file doesn't exist.
 * The slug becomes part of a file path, so callers must validate it first (see routes/pages.ts).
 */
export async function getPage(slug: string): Promise<PageInformation | null> {
  const page = await readStoredPage(slug);
  if (page === null) {
    return null;
  }
  // Promise.all reads the files at the same time and keeps the items in order.
  const content = await Promise.all(page.content.map((item) => loadText(item)));
  return { ...page, content };
}

/**
 * Slug, title, summary, thumbnail, context and tags (if any) of every page in a category, in display order,
 * or null if the category doesn't exist. Listed pages with no file are skipped.
 */
export async function listPageSummaries(category: string): Promise<PageSummary[] | null> {
  const categories = await readCategories();
  // hasOwn: only keys written in the file count, not built-in ones like "constructor".
  if (!Object.hasOwn(categories, category)) {
    return null;
  }
  // Read all page files at the same time rather than one after another.
  // The stored version is enough: summaries don't include the texts.
  const pages = await Promise.all(categories[category].map((slug) => readStoredPage(slug)));

  return pages
    .filter((page) => page !== null)
    .map((page) => ({
      slug: page.slug,
      title: page.title,
      summary: page.summary,
      thumbnail: page.thumbnail, // undefined if the page has none; res.json then leaves it out
      context: page.context, // same
      tags: page.tags, // same
    }));
}
