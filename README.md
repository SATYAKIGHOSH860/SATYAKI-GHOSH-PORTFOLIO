# Satyaki Ghosh — AI Engineer Portfolio

A responsive portfolio built with Vite. The site reads the newest PDF or DOCX in [`cv/`](cv/) on every build, extracts its content, and publishes that file as the downloadable CV.

## Run locally

```bash
npm install
npm run dev
```

## Update the portfolio

1. Put your updated text-based PDF or DOCX in `cv/`. Remove older CVs if possible.
2. Use clear section headings: **Summary**, **Skills**, **Experience**, **Projects**, **Education**, **Certifications**. See [`cv/README.md`](cv/README.md).
3. Commit and push to the GitHub repository. Vercel automatically rebuilds when the connected branch changes. The build picks the newest CV, updates the page, and makes it available from the **Resume** button.

The parser extracts information already present in the CV. It does not invent experience or projects. Review the first deployment after changing your CV layout; highly designed resumes and scanned PDFs may not extract cleanly. A DOCX or text-based, single-column PDF works best.

## Deploy on Vercel

Import the GitHub repository into Vercel as a new project. Choose the free **Hobby** plan, leave the framework as Vite, and deploy. The repository includes `vercel.json` with the build and output settings. Subsequent pushes to the production branch trigger automatic deployments.

No paid service, API key, or server is needed for the CV workflow. Vercel's free plan has usage limits; see Vercel's current plan terms.

## Structure

- `cv/` — source CV files (commit these to Git)
- `scripts/sync-cv.mjs` — build-time extraction and CV copying
- `src/generated.json` — generated portfolio data
- `src/main.js` and `src/style.css` — portfolio UI
