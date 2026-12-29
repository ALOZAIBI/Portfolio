// What: TypeScript types for pageInformation, the JSON the backend sends to the frontend,
// and for its stored version, the JSON files in backend/data/page-informations.
// How: Types only, with no runtime code. They match docs/JSONFormat.md. If the format changes, update both.

export type TextItem = {
  type: "text";
  text: string; // Markdown
};

export type ImageItem = {
  type: "image";
  src: string;
  alt: string;
  caption?: string; // Optional plain text shown under the image
};

export type VideoItem = {
  type: "video";
  src: string;
};

export type LinkItem = {
  type: "link";
  label: string;
  url: string;
};

// Shows a category's pages as cards. Holds only the category name, not the pages themselves.
export type CardsItem = {
  type: "cards";
  category: string;
  limit?: number; // show only the first pages of the category; without it, show them all
};

// A "discriminated union": the `type` field tells TypeScript which of the shapes
// above an item is, so after checking `item.type === "image"` it knows `item.src` exists.
export type ContentItem = TextItem | ImageItem | VideoItem | LinkItem | CardsItem;

export type PageInformation = {
  slug: string;
  title: string;
  summary: string; // One short sentence, plain text
  thumbnail?: { src: string; alt: string }; // Optional picture for the page's card
  context?: string; // Optional, who or what the project was for, e.g. "Airbus" or "Personal"
  tags?: string[]; // Optional short labels for the page and its card, e.g. the technologies used
  content: ContentItem[];
};

// The "Stored" types describe the JSON files, where a text can also be a link to a Markdown file.
// The page store replaces each `src` with the file's text, so the frontend only ever gets a TextItem.
export type StoredTextItem = TextItem | {
  type: "text";
  src: string; // Name of a file in backend/data/page-texts
};

// Same as PageInformation, except for the text items of `content`.
export type StoredPageInformation = Omit<PageInformation, "content"> & {
  content: (ContentItem | StoredTextItem)[];
};

// What GET /pages?category=... returns for each page: enough to build links or cards.
export type PageSummary = Pick<PageInformation, "slug" | "title" | "summary" | "thumbnail" | "context" | "tags">;
