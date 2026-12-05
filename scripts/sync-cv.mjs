import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cvDir = path.join(root, 'cv');
const publicDir = path.join(root, 'public');
const output = path.join(root, 'src', 'generated.json');
const sections = {
  summary: /^(professional\s+)?(summary|profile|about me|objective)$/i,
  skills: /^(technical\s+)?(skills|technologies|tech stack|tools|expertise|competencies)$/i,
  experience: /^(professional\s+|work\s+)?(experience|employment|work history|internships?)$/i,
  projects: /^(selected\s+|personal\s+|key\s+)?projects?$/i,
  research: /^(selected\s+)?(research|research work|publications?)$/i,
  achievements: /^(achievements?|honors?|accomplishments?)$/i,
  education: /^(education|academic background|academics)$/i,
  certifications: /^(certifications?|certificates?|awards?)(\s*&\s*awards?)?$/i,
};

function clean(s) { return s.replace(/[\u2022\u25cf\u25e6]/g, '•').replace(/([A-Za-z)])(Expected\s+\d{4}|CGPA:|Manuscript\b|20\d{2}\b)/g, '$1 $2').replace(/\s+/g, ' ').trim(); }
function unique(values) { return [...new Set(values.filter(Boolean))]; }
function findSection(line) { return Object.entries(sections).find(([, re]) => re.test(line.replace(/[:\s]+$/, '')))?.[0]; }
function stripBullet(line) { return line.replace(/^[•\-–*]\s*/, '').trim(); }
function grouped(lines, type) {
  const groups = []; let current; let wasDetail = false;
  for (const line of lines) {
    const bullet = /^[•\-–*]\s/.test(line);
    const educationTitle = /^(master|bachelor|doctor|ph\.?d|b\.?tech|m\.?tech|diploma)/i.test(line);
    const previousComplete = /[.!?]$/.test(current?.details.at(-1) || '');
    const heading = type === 'education' ? educationTitle : !bullet && !/^(tech stack|technologies|tools|built with)\s*:/i.test(line) && (groups.length === 0 || wasDetail && previousComplete) && (type === 'projects' || type === 'research' || line.length < 110 && !/[.!?]$/.test(line));
    if (heading) {
      const parts = type === 'projects' ? line.split('|').map(clean) : [line];
      current = { title: parts[0], details: parts.slice(1).filter(part => part && !/^(GitHub|Live App)$/i.test(part)) };
      groups.push(current); wasDetail = false;
    }
    else if (current) {
      const detail = stripBullet(line);
      if (!bullet && !current.details.length && type === 'research') {
        const [titlePart, ...metadata] = detail.split('|').map(clean);
        current.title += ` ${titlePart}`;
        current.details.push(...metadata);
      }
      else if (!bullet && !/^[^:]{1,30}:/.test(detail) && current.details.length && !/[.!?]$/.test(current.details.at(-1))) current.details[current.details.length - 1] += ` ${detail}`;
      else current.details.push(detail);
      wasDetail = true;
    }
  }
  return groups;
}

function listed(lines) {
  const items = [];
  for (const line of lines) {
    if (/^[–-]/.test(line) && items.length) items[items.length - 1] += ` — ${stripBullet(line)}`;
    else items.push(stripBullet(line));
  }
  return items;
}

async function getText(file) {
  if (file.toLowerCase().endsWith('.pdf')) return (await pdf(await fs.readFile(file))).text;
  return (await mammoth.extractRawText({ path: file })).value;
}

await fs.mkdir(publicDir, { recursive: true });
const files = (await fs.readdir(cvDir, { withFileTypes: true }))
  .filter(f => f.isFile() && /\.(pdf|docx)$/i.test(f.name));
const candidates = await Promise.all(files.map(async f => {
  const stat = await fs.stat(path.join(cvDir, f.name));
  let committedAt = 0;
  try { committedAt = Number(execFileSync('git', ['log', '-1', '--format=%ct', '--', `cv/${f.name}`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()) * 1000 || 0; } catch { /* local folder may not be a Git checkout */ }
  return { name: f.name, stat, score: process.env.VERCEL ? committedAt || stat.mtimeMs : Math.max(committedAt, stat.mtimeMs) };
}));
candidates.sort((a, b) => b.score - a.score || b.name.localeCompare(a.name));
const latest = candidates[0];
const data = { name: 'Satyaki Ghosh', role: 'AI Engineer', summary: '', email: 'ghoshsatyaki860@gmail.com', links: { github: 'https://github.com/SATYAKIGHOSH860', linkedin: 'https://www.linkedin.com/in/satyakighosh860/' }, skills: [], experience: [], projects: [], research: [], education: [], certifications: [], achievements: [], cvUrl: null, cvName: null, updated: null };

for (const old of await fs.readdir(publicDir)) if (/^latest-cv\.(pdf|docx)$/i.test(old)) await fs.rm(path.join(publicDir, old));

if (latest) {
  const source = path.join(cvDir, latest.name);
  const text = await getText(source);
  if (!text.trim()) throw new Error(`No selectable text found in ${latest.name}. Please use a text-based PDF or DOCX.`);
  const lines = text.split(/\r?\n/).map(clean).filter(Boolean);
  const buckets = Object.fromEntries(Object.keys(sections).map(key => [key, []]));
  let active = null;
  for (const line of lines) {
    const key = findSection(line);
    if (key) { active = key; continue; }
    if (active) buckets[active].push(line);
  }
  data.email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || data.email;
  const urls = unique(text.match(/(?:https?:\/\/)?(?:www\.)?(?:linkedin\.com\/in\/|github\.com\/)[^\s,;)>]+/gi) || []).map(x => x.replace(/[.]+$/, ''));
  data.links.linkedin = urls.find(x => /linkedin\.com/i.test(x)) || data.links.linkedin;
  data.links.github = urls.find(x => /github\.com/i.test(x)) || data.links.github;
  for (const key of ['linkedin', 'github']) if (data.links[key] && !/^https?:\/\//i.test(data.links[key])) data.links[key] = `https://${data.links[key]}`;
  data.summary = buckets.summary.join(' ').slice(0, 580);
  data.skills = unique(buckets.skills.flatMap(line => stripBullet(line).replace(/^[^:]{1,30}:\s*/, '').split(/[,|•]/)).map(clean)).filter(x => x.length > 1 && x.length < 55).slice(0, 24);
  data.experience = grouped(buckets.experience, 'experience');
  data.projects = grouped(buckets.projects, 'projects');
  data.research = grouped(buckets.research, 'research');
  data.education = grouped(buckets.education, 'education');
  data.certifications = listed(buckets.certifications);
  data.achievements = listed(buckets.achievements);
  const extension = path.extname(latest.name).toLowerCase();
  data.cvUrl = `/latest-cv${extension}`;
  data.cvName = latest.name;
  data.updated = latest.stat.mtime.toISOString();
  await fs.copyFile(source, path.join(publicDir, `latest-cv${extension}`));
  console.log(`Portfolio content loaded from cv/${latest.name}`);
} else {
  console.log('No CV found. Building the portfolio preview with introductory content.');
}

await fs.writeFile(output, JSON.stringify(data, null, 2) + '\n');
