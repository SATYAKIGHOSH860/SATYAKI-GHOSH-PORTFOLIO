/* Shapes of every /content record. Components render these shapes and must
   never hardcode the data itself (Master Prompt §9.3). */

export interface Profile {
  name: string;
  brand?: string;
  tagline: string;
  bio: string;
  status: string;
  email: string;
  phone?: string;
  github?: string;
  linkedin?: string;
  hackerrank?: string;
  resumeUrl: string;
  /** Optional terminal lines for the hero code accent. "$ …" renders as a prompt. */
  terminal?: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
  order?: number;
}

export interface CertificateEntry {
  title: string;
  issuer: string;
  /** "YYYY-MM" (rendered "Mar 2026") or free text. Empty = hidden — never invent. */
  date?: string;
  credentialUrl?: string;
  order?: number;
}

export interface ProjectEntry {
  title: string;
  description: string;
  tags?: string[];
  /** Public path like "/projects/name.png". Empty = clean 16:9 placeholder. */
  screenshot?: string;
  liveUrl?: string;
  githubUrl?: string;
  order?: number;
  /** Bullet lines from the markdown body (parsed, available for future use). */
  highlights?: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  detail?: string;
  order?: number;
}
