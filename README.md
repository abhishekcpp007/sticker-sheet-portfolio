# Abhishek Verma

Source of my personal site, live at **https://abhishekcpp007.github.io**.

I'm an AI Engineer in Gurugram, India. I build the test environments that AI coding agents are trained and graded in, and I send bug fixes to the open source libraries I use.

- GitHub: https://github.com/abhishekcpp007
- LinkedIn: https://www.linkedin.com/in/abhisekverma007/

## How it's built

The site is a React app, built with Vite and TypeScript. Every build also renders the page to plain HTML, so search engines get the full content without running any script.

- `src/data/prs.json` holds every merged pull request
- `src/data/site.ts` holds the projects, jobs and skills
- `src/components/` has one file per page section
- `src/styles.css` is the whole design

```bash
npm install
npm run dev      # local preview with hot reload
npm test         # unit and component tests
npm run build    # type check, bundle and prerender into dist/
```

To add a merged pull request, add one entry to `src/data/prs.json`. The counts on the page update on their own.

Pushes to `main` are built and deployed by GitHub Actions.
