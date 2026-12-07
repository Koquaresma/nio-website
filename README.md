# NIO

Personal portfolio website of Amin Nikookar (NIO): architecture, interior and furniture design.

Live site: https://koquaresma.github.io/nio-website/

Built with Next.js (App Router) and Tailwind CSS, so it can be imported into [v0](https://v0.app) or deployed on Vercel as is.

## Structure

- `app/page.tsx` – home page: a grid with one tile (cover photo) per project
- `app/projects/[slug]/page.tsx` – one page per project: description, key facts and photos
- `lib/projects.ts` – all project content (titles, texts, facts, image count). Edit this file to change texts or add a project.
- `public/projects/<slug>/1.jpg … 4.jpg` – web-optimised photos; `1.jpg` is the cover tile

## Run locally

```bash
npm install
npm run dev
```

## Add a project

1. Add a folder `public/projects/<slug>/` with `1.jpg` (cover) and up to three more photos.
2. Add an entry to `lib/projects.ts` with the same `slug`.

## Import into v0

In v0, choose **New project → Import from GitHub** and select this repository.
