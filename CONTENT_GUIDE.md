# Content Guide — edit anything, anytime

Everything on the site is driven by files in `/content`. Components only define
card shapes; they never contain names, dates, or descriptions. Adding a 7th
project or a 5th certificate requires **zero code changes**.

**Publishing flow (no dev environment needed):** open the repo on GitHub → 
navigate into `/content` → edit or **Add file → Create new file** → commit.
Vercel auto-redeploys; live in under a minute.

---

## Profile (`content/profile.json`)

| Field | Shown |
|---|---|
| `name` | Hero headline, copyright |
| `brand` | Nav + footer wordmark (falls back to `name`) |
| `tagline` | Teal line under the name; footer |
| `bio` | Hero intro, About card, SEO description |
| `status` | Status card + contact band ("Open to internships…" — keep general; never name unconfirmed applications) |
| `email` | Contact button |
| `github` / `linkedin` / `hackerrank` | Social icons (leave `""` to hide one) |
| `resumeUrl` | All Resume buttons — points at `/resume.pdf` |
| `terminal` | Hero terminal lines. `"$ …"` renders as a prompt; `"✓ …"`/`"→ …"` render teal. Optional |

**Replace the résumé:** overwrite `public/resume.pdf` with a new PDF. Done.

## Skills (`content/skills.json`)

A flat JSON array of strings. Order in the file = order on the page.

## Projects (`content/projects/*.md`)

One file per project:

```markdown
---
title: "Project Name"
description: "One or two sentences shown on the card."
tags: ["Python", "TensorFlow"]
screenshot: ""
liveUrl: ""
githubUrl: "https://github.com/you/repo"
order: 5
---

- Optional bullet highlights (parsed, reserved for future use).
```

- `order` controls position (1 = first).
- **Screenshots:** while `screenshot` is `""`, the card shows a clean 16:9
  placeholder with identical layout/spacing. To replace: add a 16:9 image
  (~1280×720+) to `public/projects/`, then set
  `screenshot: "/projects/your-file.png"`. Nothing else changes.
- `liveUrl` set → link reads "View Project"; otherwise "View Code" → `githubUrl`.
- Delete the file to remove the project.

## Certificates (`content/certificates/*.md`)

```markdown
---
title: "Certificate Name"
issuer: "Organization"
date: ""
credentialUrl: ""
order: 5
---
```

- `date` accepts `"YYYY-MM"` (renders "Mar 2026") or free text. **Leave `""` if
  unknown — it's simply hidden; never invent a date.**
- Empty `credentialUrl` hides the "View Credential →" link.

## Education (`content/education/*.md`)

```markdown
---
degree: "M.Tech, Artificial Intelligence & Data Science"
institution: "KIIT, Bhubaneswar"
period: "2025 – 2027 (Expected)"
detail: "CGPA: 8.22/10.0"
order: 1
---
```

`detail` is the small monospace line (CGPA etc.) — optional.

## Experience (`content/experience/*.md`)

The Experience section is hidden until this folder has entries. Add:

```markdown
---
role: "ML Engineering Intern"
company: "Company Name"
period: "Jun 2026 – Aug 2026"
detail: "Optional one-liner"
order: 1
---
```

## What NOT to edit

- `app/`, `components/`, `lib/` — design and layout. The site never needs a
  redesign to reflect new content.
- Don't add accent colors or new fonts; the design system is intentionally
  disciplined (one teal, Inter + JetBrains Mono).
