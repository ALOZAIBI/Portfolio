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


### Frontend
Each page will use the base layout in frontend/src/layouts with the pageInformation slotted in

Style is in frontend/src/styles

components are in frontend/src/components



### Media
Images/videos go in frontend/public/media/<slug>/ and are referenced as /media/... in the JSON, not served by the backend: static hosting serves them cheaply and fast, so the backend stays data-only.

## Git
Commit directly to main it's fine.

## Astro
marked for Markdown installed
For astro stuff read src/AGENTS.md
For each astro file start it with a comment as follows
What: What this file does
How: How this file does it (if pertinent)