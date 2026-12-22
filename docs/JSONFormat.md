The pageInformation JSON's that the backend would provide to the frontend will be of the following format.

Pages are grouped into categories in backend/data/page_categories.json: each key is a category, its value is the slugs in display order.
To add a category, add a key to that file (no backend code changes). A page can be in several categories; a page in none is hidden.

Endpoints:

    GET /pages?category=projects   → [{ slug, title, summary }, ...] in display order, 400 if category is missing, 404 if it doesn't exist
    GET /pages/:slug               → the full pageInformation, or 404 if it isn't listed in any category or doesn't exist

pageInformation:
    slug: STRING 
    title: STRING
    content: Array of content items that are ordered so that each pageInformation can have a different layout
    summary: STRING


content:
    type: One of [text, image, video, link]

    The other fields depend on type:

    text:
        text: STRING (Markdown)

    image:
        src: STRING
        alt: STRING

    video:
        src: STRING

    link:
        label: STRING
        url: STRING

Example:

```json
{
  "slug": "weather-app",
  "title": "Weather App",
  "summary": "A personal project of a weather app",
  "content": [
    {
      "type": "text",
      "text": "## Overview\nA small app that shows the **weekly forecast** for any city."
    },
    {
      "type": "image",
      "src": "/media/weather-app/forecast.png",
      "alt": "Screenshot of the weekly forecast view"
    },
    {
      "type": "text",
      "text": "## What I learned\n- Calling a public REST API\n- Handling loading and error states"
    },
    {
      "type": "link",
      "label": "GitHub",
      "url": "https://github.com/your-username/weather-app"
    }
  ]
}
```