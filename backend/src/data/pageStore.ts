// What: Loads page data (pageInformation) for the routes.
// How: Reads the ordered slug list of each category from data/page_categories.json and each page
// from data/page-informations/<slug>.json. Only slugs listed in a category are served.
// The only file that knows page data lives in JSON files. If we move to a database later,
// this file changes and the routes that call these functions stay the same.

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { PageInformation, PageSummary } from "../types/pageInformation.ts";

// Resolve paths from this file's location, not from the folder `node` was started in.
const DATA_DIR = path.join(import.meta.dirname, "..", "..", "data");
const CATEGORIES_FILE = path.join(DATA_DIR, "page_categories.json");
const PAGES_DIR = path.join(DATA_DIR, "page-informations");

/** Category name → slugs in display order, most important first. */
type PageCategories = Record<string, string[]>;

async function readCategories(): Promise<PageCategories> {
  const raw = await readFile(CATEGORIES_FILE, "utf-8");
  return JSON.parse(raw) as PageCategories;
}

/**
 * One page's full data, or null if it isn't listed in any category (hidden)
 * or its JSON file doesn't exist.
 */
export async function getPage(slug: string): Promise<PageInformation | null> {
  const categories = await readCategories();
  // Object.values gives the slug lists; flat() joins them into a single list.
  if (!Object.values(categories).flat().includes(slug)) {
    return null;
  }
  return readPageFile(slug);
}

/**
 * Slug, title and summary of every page in a category, in display order, or null if the
 * category doesn't exist. Listed pages with no file are skipped.
 */
export async function listPageSummaries(category: string): Promise<PageSummary[] | null> {
  const categories = await readCategories();
  // hasOwn: only keys written in the file count, not built-in ones like "constructor".
  if (!Object.hasOwn(categories, category)) {
    return null;
  }
  // Read all page files at the same time rather than one after another.
  const pages = await Promise.all(categories[category].map((slug) => readPageFile(slug)));

  return pages
    .filter((page) => page !== null)
    .map((page) => ({ slug: page.slug, title: page.title, summary: page.summary }));
}

// Not exported: callers go through getPage, which checks the categories first.
async function readPageFile(slug: string): Promise<PageInformation | null> {
  try {
    const raw = await readFile(path.join(PAGES_DIR, `${slug}.json`), "utf-8");
    return JSON.parse(raw) as PageInformation;
  } catch (error) {
    // ENOENT = "file not found": treat as a missing page. Anything else is a real error.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }
    throw error;
  }
}
