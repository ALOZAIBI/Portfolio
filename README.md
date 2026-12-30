# Portfolio

The portfolio website of Ibrahim AL OZAIBI, presenting my projects, experience and CV.

The frontend and the backend are separate, to practise that kind of architecture:

- **[backend/](backend/)** (TypeScript, Express) serves the content of each page as JSON.
- **[frontend/](frontend/)** (Astro) fetches that JSON when the site is built, and turns it into static web pages.

## Run it locally

Requires Node.js 22.23.4 or later.

Start the backend first, on http://localhost:3000:

```sh
cd backend
npm install
npm run dev
```

Then start the frontend in a second terminal, on http://localhost:4321:

```sh
cd frontend
npm install
npm run dev
```

## Build

With the backend running:

```sh
cd frontend
npm run build
```

The site is generated in `frontend/dist/`. The backend is only needed during the build. To view the result, run `npm run preview`.

## Project structure

```text
backend/
  data/page-informations/   One JSON file per page
  data/page-texts/          The pages' texts, in Markdown
  data/page_categories.json Which pages are in each category, in display order
  src/                      The Express server
docs/JSONFormat.md          The page format and the API endpoints
frontend/
  public/media/             Images and videos
  src/                      Pages, layout, components and styles
```

## Add a project

1. Create `backend/data/page-informations/<slug>.json`, following [docs/JSONFormat.md](docs/JSONFormat.md).
2. Put its texts in `backend/data/page-texts/` and its images or videos in `frontend/public/media/<slug>/`.
3. Add its slug to `projects` in `backend/data/page_categories.json`.
4. Rebuild the frontend with the backend running.
