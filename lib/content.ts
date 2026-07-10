import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  CertificateEntry,
  EducationEntry,
  ExperienceEntry,
  Profile,
  ProjectEntry,
} from "./types";

/* Build-time content loaders (Master Prompt §9.3).
   Every section of the site reads from /content through these functions —
   adding a file to a collection folder is the ONLY step needed to publish. */

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, file), "utf8")) as T;
}

function parseBullets(body: string): string[] {
  return body
    .split(/\r?\n/)
    .filter((line) => /^\s*-\s+/.test(line))
    .map((line) => line.replace(/^\s*-\s+/, "").trim());
}

function byOrder(a: { order?: number }, b: { order?: number }): number {
  return (a.order ?? 99) - (b.order ?? 99);
}

/** Reads every .md file in a /content collection folder, parses frontmatter,
    sorts by `order`. Missing folder → empty collection (section is skipped). */
function readCollection<T extends { order?: number }>(dir: string): T[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), "utf8"));
      return { ...data, highlights: parseBullets(content) } as unknown as T;
    })
    .sort(byOrder);
}

export function getProfile(): Profile {
  return readJson<Profile>("profile.json");
}

export function getSkills(): string[] {
  return readJson<string[]>("skills.json");
}

export function getEducation(): EducationEntry[] {
  return readCollection<EducationEntry>("education");
}

export function getCertificates(): CertificateEntry[] {
  return readCollection<CertificateEntry>("certificates");
}

export function getProjects(): ProjectEntry[] {
  return readCollection<ProjectEntry>("projects");
}

export function getExperience(): ExperienceEntry[] {
  return readCollection<ExperienceEntry>("experience");
}
