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

### Media
Images/videos go in frontend/public/media/<slug>/ and are referenced as /media/... in the JSON, not served by the backend: static hosting serves them cheaply and fast, so the backend stays data-only.

### Frontend
Each page will use the base layout in frontend/src/layouts followed by the pageInformation

The style is in frontend/src/styles

## Git
Commit directly to main it's fine.

## Astro
For astro stuff read src/AGENTS.md