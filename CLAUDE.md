## CLAUDE
If any changes are to be done to CLAUDE.md keep it as short as possible

## Project

A portfolio website to show my projects to be used to apply for jobs.

## Architecture

frontend and backend are separate to practice separate architecture skills.

frontend is Astro since it's simply and a good fit for creating a portfolio

backend is TypeScript + Express
### Backend
The backend serves data as pageInformation (JSON) in the format docs/JSONFormat.md the frontend fetches and displays it.

backend/data/page_categories.json holds the page_informations per category. So the frontend can choose which category to fetch.

### Frontend
Each page will use the base layout in frontend/src/layouts with the pageInformation slotted in

The home page's intro and experience are written directly in frontend/src/pages/index.astro, not served by the backend.

Style is in frontend/src/styles

components are in frontend/src/components

page-information can be presented in multiple components.
    PageCard displays the thumbnail, context, title, summary and tags
    PageContent displays the context, title, tags and all the content
    PageCardList displays a category as PageCards

frontend/src/pages/[category]/[slug].astro creates the webpages (/<category>/<slug>). To add a category see docs/JSONFormat.md



### Media
Images/videos go in frontend/public/media/<slug>/ and are referenced as /media/... in the JSON, not served by the backend: static hosting serves them cheaply and fast, so the backend stays data-only.

## Git
Commit directly to main it's fine.

###Project Repos
https://github.com/ALOZAIBI/ReStick
https://github.com/ALOZAIBI/PluginSystemGMSH
https://github.com/ALOZAIBI/magix3dPluginSystem
https://github.com/ALOZAIBI/GodotAndProject

## Astro
marked for Markdown installed
For astro stuff read frontend/AGENTS.md
For each astro file start it with a comment as follows
What: What this file does
How: How this file does it (if pertinent)