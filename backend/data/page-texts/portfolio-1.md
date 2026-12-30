## Overview

This website presents my projects. A static site would have been enough, but I separated the frontend and the backend to practise that kind of architecture, and for the love of the game.

I built it with the assistance of Claude Code, and I chose or guided the main architectural decisions: splitting the frontend and the backend, describing pages as JSON made of different types of content, and grouping pages into categories so that the site is easy to extend.

## Architecture

- The **backend** (TypeScript and Express) serves the content of each page as JSON.
- The **frontend** (Astro) fetches that JSON when the site is built, and turns it into web pages.
- **Images and videos** are served with the frontend's static files, so the backend only handles data.

## Pages as data

Each project page is a JSON file containing an ordered list of items: text, images, videos, links or cards. The texts are written in separate Markdown files. Each page can therefore have its own layout, and adding a project to the site doesn't require any new code.

For example, this is a shortened version of the file behind the [3D viewer](/projects/opencascade-viewer) page:

```json
{
  "slug": "opencascade-viewer",
  "title": "3D Viewer with OpenCascade and Godot",
  "context": "CEA Internship",
  "tags": ["C#", "C++", "Godot", "OpenCascade", "Shaders"],
  "content": [
    { "type": "text", "src": "opencascade-viewer-1.md" },
    { "type": "video", "src": "/media/opencascade-viewer/select-and-view.mp4" },
    { "type": "text", "src": "opencascade-viewer-2.md" },
    { "type": "link", "label": "GitHub", "url": "https://github.com/ALOZAIBI/GodotAndProject" }
  ]
}
```

## Page categories

A category is a group of pages of the same kind. This website only has one, "projects", because each of its pages presents a project. The Projects page asks the backend for that category and shows each of its pages as a card.

The same system could hold other kinds of pages: an "experience" category with a page for each internship, or a "news" category with a page for each update. Adding one only takes listing its pages in a JSON file and adding its name to the frontend's list of categories. The backend code doesn't change.
