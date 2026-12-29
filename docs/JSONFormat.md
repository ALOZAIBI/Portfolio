The pageInformation JSON's that the backend would provide to the frontend will be of the following format.

Pages are grouped into categories in backend/data/page_categories.json: each key is a category, its value is the slugs in display order.
A page can be in several categories; a page in none isn't in any list, but can still be fetched by its slug (e.g. home).

To add a category (no backend code changes):

    1. Add a key to backend/data/page_categories.json
    2. Add its name to the categories array in frontend/src/pages/[category]/[slug].astro, so each of its pages gets a webpage at /<category>/<slug>. Cards link to these webpages.
    3. Rebuild the frontend with the backend running

Endpoints:

    GET /pages?category=projects   → [{ slug, title, summary, thumbnail?, context?, tags? }, ...] in display order, 400 if category is missing, 404 if it doesn't exist
    GET /pages/:slug               → the full pageInformation, or 404 if it doesn't exist

pageInformation:
    slug: STRING 
    title: STRING
    content: Array of content items that are ordered so that each pageInformation can have a different layout
    summary: STRING
    thumbnail: (optional) { src: STRING, alt: STRING }, the picture on the page's card. Without it the card shows the first letter of the title
    context: (optional) STRING, who or what the project was for, e.g. Airbus, University, Personal. Shown above the title
    tags: (optional) Array of STRING, short labels on the page and its card, e.g. the technologies used


content:
    type: One of [text, image, video, link, cards]

    The other fields depend on type:

    text: (exactly one of these two fields)
        text: STRING (Markdown)
        src: STRING, name of a Markdown file in backend/data/page-texts, e.g. weather-app-1.md

        Files are named <slug>-<order>.md, where order counts the page's Markdown files from 1, top to bottom.
        Use one file per block of text: start a new one only after another type of item, e.g. an image.
        The backend replaces src with the file's text, so GET /pages/:slug always returns text.

    image:
        src: STRING
        alt: STRING
        caption: (optional) STRING, plain text shown under the image

    video:
        src: STRING

    link:
        label: STRING
        url: STRING

    cards: (shows a category's pages as cards; use a category whose pages have webpages, or the links will 404)
        category: STRING
        limit: (optional) NUMBER, shows only the first pages of the category, in display order. Without it, all are shown

Example:

```json
{
  "slug": "weather-app",
  "title": "Weather App",
  "summary": "A personal project of a weather app",
  "thumbnail": {
    "src": "/media/weather-app/thumbnail.png",
    "alt": "Weekly forecast view"
  },
  "context": "Personal",
  "tags": ["TypeScript", "REST API"],
  "content": [
    {
      "type": "text",
      "src": "weather-app-1.md"
    },
    {
      "type": "image",
      "src": "/media/weather-app/forecast.png",
      "alt": "Screenshot of the weekly forecast view"
    },
    {
      "type": "text",
      "src": "weather-app-2.md"
    },
    {
      "type": "link",
      "label": "GitHub",
      "url": "https://github.com/your-username/weather-app"
    }
  ]
}
```