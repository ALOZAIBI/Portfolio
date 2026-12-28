// What: TypeScript types for pageInformation, the JSON the backend sends to the frontend.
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

// What GET /pages?category=... returns for each page: enough to build links or cards.
export type PageSummary = Pick<PageInformation, "slug" | "title" | "summary" | "thumbnail" | "context" | "tags">;
