// What: Loads page data (pageInformation) for the routes.
// How: Reads the display order from data/page_information_order.json and each page from
// data/page-informations/<slug>.json. Only slugs listed in the order file are served.
// The only file that knows page data lives in JSON files. If we move to a database later,
// this file changes and the routes that call these functions stay the same.

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { PageInformation, PageSummary } from "../types/pageInformation.ts";

// Resolve paths from this file's location, not from the folder `node` was started in.
const DATA_DIR = path.join(import.meta.dirname, "..", "..", "data");
const ORDER_FILE = path.join(DATA_DIR, "page_information_order.json");
const PAGES_DIR = path.join(DATA_DIR, "page-informations");

/** Slugs in display order, most important first. */
export async function getPageOrder(): Promise<string[]> {
  const raw = await readFile(ORDER_FILE, "utf-8");
  return JSON.parse(raw) as string[];
}

/**
 * One page's full data, or null if it isn't listed in the order file (hidden)
 * or its JSON file doesn't exist.
 */
export async function getPage(slug: string): Promise<PageInformation | null> {
  const order = await getPageOrder();
  if (!order.includes(slug)) {
    return null;
  }
  return readPageFile(slug);
}

/** Slug and title of every listed page, in display order. Listed pages with no file are skipped. */
export async function listPageSummaries(): Promise<PageSummary[]> {
  const order = await getPageOrder();
  // Read all page files at the same time rather than one after another.
  const pages = await Promise.all(order.map((slug) => readPageFile(slug)));

  return pages
    .filter((page) => page !== null)
    .map((page) => ({ slug: page.slug, title: page.title }));
}

// Not exported: callers go through getPage, which checks the order list first.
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
