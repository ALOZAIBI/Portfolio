> **PLACEHOLDER PAGE**: first draft, to be completed.

## Overview

This website presents my projects. A static site would have been enough, but I separated the frontend and the backend to practise that kind of architecture.

## Architecture

- The **backend** (TypeScript and Express) serves the content of each page as JSON.
- The **frontend** (Astro) fetches that JSON when the site is built, and turns it into web pages.
- **Images and videos** are served with the frontend's static files, so the backend only handles data.

> **PLACEHOLDER**: diagram of the frontend, the backend and the data

## Pages as data

Each project page is a JSON file containing an ordered list of items: text, images, videos, links or cards. The texts are written in separate Markdown files. Each page can therefore have its own layout, and adding a project to the site doesn't require any new code.

This is a shortened version of this page's own file:

```
{
  "slug": "portfolio",
  "title": "This Portfolio",
  "content": [
    { "type": "text", "src": "portfolio-1.md" }
  ]
}
```

## What I learned

> **PLACEHOLDER**: lessons learned, and a link to the code
