## Pages as data

Each project page is a JSON file containing an ordered list of items: text, images, videos, links or cards. The texts are written in separate Markdown files. Each page can therefore have its own layout, and adding a project to the site doesn't require any new code.

This is a shortened version of this page's own file:

```json
{
  "slug": "portfolio",
  "title": "This Portfolio",
  "content": [
    { "type": "text", "src": "portfolio-1.md" },
    { "type": "image", "src": "/media/portfolio/uml.png" },
    { "type": "text", "src": "portfolio-2.md" }
  ]
}
```
