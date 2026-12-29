// Builds the complete, multi-page CV from the site's content files, so facts live in one place.
// Output: resume-source/Salma_Borchani_CV_Full_EN.pdf (kept out of /public, so it is not on the site).
// Requires Playwright with Chromium, and Node >= 22.18 (imports the .ts content files directly).
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { rmSync, writeFileSync } from 'node:fs';
import { profile } from '../src/content/profile.ts';
import { publicRoles, education } from '../src/content/experience.ts';
import { publicProjects } from '../src/content/projects.ts';
import { publications } from '../src/content/research.ts';
import { publicSkillGroups, academicFamiliarity } from '../src/content/skills.ts';
import { publicActivities } from '../src/content/activities.ts';
import { labProjects } from '../src/content/world.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://salma-borchani.netlify.app';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bare = (url) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
const a = (url, text = bare(url)) => `<a href="${url}">${esc(text)}</a>`;
const ul = (items) => (items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');
const row = (title, date = '') => `<div class="row"><h3>${esc(title)}</h3><span class="date">${esc(date)}</span></div>`;
const field = (label, html) => (html ? `<div class="field"><b>${label}</b><div>${html}</div></div>` : '');
const section = (title, body, cls = '') => `<section class="${cls}"><h2>${title}</h2>${body}</section>`;

// CV wording: the site speaks in the first person, a CV does not.
const summary = `AI engineer and data scientist in Paris, trained as a software engineer at INSAT (Tunis), working across machine
learning, generative AI, data engineering and scientific research. Currently at Sesame IT (Jizo AI), applying machine learning
and retrieval to network security, first as an intern and now full time. Previously a data engineer for London-based Synapse AI,
and a deep learning research intern at the University of Wyoming, where the work on astronomical survey images led to a co-authored
paper. Takes problems from requirements to deployment, and explains the results to engineers, managers and commercial teams.`;
const keyFacts = [
  ['Production ML', 'Real-time detection engine for industrial networks, deployed to pre-production and production.'],
  ['Generative AI', 'Self-hosted RAG platform with hybrid retrieval and private, local LLM inference.'],
  ['Published research', 'Co-author, Open Journal of Astrophysics (arXiv:2507.12784).'],
  ['Scholarship', 'Thomas Jefferson Scholarship Program: one of 27 scholars selected from 10,000+ applications.'],
];
const interests = [
  ['Theatre', 'Acting, including a role in The Laramie Project'],
  ['Travel', 'Discovering new cultures'],
  ['Reading', 'Thrillers, above all Freida McFadden'],
  ['Tennis', 'Played for fun'],
  ['Music', 'As a listener'],
];
const attribution = (m) => m.attribution
  .replace('My internship result · separate from the paper', 'internship result, separate from the paper')
  .replace(/^Research team result/, 'research team result')
  .replace(/^Reported result, Synapse AI.*/, '');

const experience = publicRoles.map((r) => `<article class="keep">
  ${row(r.role, r.dates)}
  <p class="org">${esc(r.organization)}${r.team ? ` (${esc(r.team)})` : ''}, ${esc(r.location)}</p>
  <p>${esc(r.summary)}</p>${ul(r.highlights)}</article>`).join('');

const projects = publicProjects.map((p) => {
  const results = p.metrics.map((m) => {
    const by = attribution(m);
    return `${m.value} ${m.label}${by ? ` (${by})` : ''}`;
  });
  return `<article class="project">
  ${row(p.title, p.dates)}
  <p class="org">${esc(p.organization.replace(' · ', ', '))} <span class="sub">| ${esc(p.category)} | ${esc(p.status)}</span></p>
  ${field('Problem', esc(p.problem))}
  ${field('Contribution', ul(p.contribution))}
  ${field('Method', p.approach ? ul(p.approach) : '')}
  ${field('Outcome', esc(p.outcome))}
  ${field('Results', ul(results))}
  ${field('Stack', esc(p.stack.join(', ')))}
  ${field('Link', p.links.map((l) => a(l.href)).join(', '))}</article>`;
}).join('');

const labs = labProjects.map((p) => `<article class="keep">
  ${row(p.title.en, p.year)}
  <p>${esc(p.summary.en)}</p>
  <p class="sub">${esc(p.area)} | ${esc(p.stack.join(', '))}<br>${a(p.repo)}</p></article>`).join('');

const papers = publications.map((p) => `<article class="keep">
  <h3>${esc(p.title)}</h3>
  <p class="org">${esc(p.authorsShort)}. ${esc(p.venue)}. ${a(p.url)}</p>
  <p>${esc(p.method)}</p>
  <p>Team result: ${esc(p.teamResult.value)} ${esc(p.teamResult.label)}.</p></article>`).join('');

const studies = education.map((e) => `<article class="keep">
  ${row(e.credential.replace(' — ', ', '), e.dates)}
  <p class="org">${esc(e.institution)}, ${esc(e.location.replace('Wyoming, United States', 'Laramie, Wyoming, USA'))}</p>
  ${e.notes.map((n) => `<p>${esc(n)}</p>`).join('')}
  ${e.honours ? `<p>${esc(e.honours.join(', '))}</p>` : ''}</article>`).join('');

// Organisation line per activity, where joining role + organisation + place would repeat itself.
const orgLine = {
  'ieee-computer-society': 'IEEE INSAT Student Branch, Tunis, Tunisia',
  'tunsa-ticad8': 'Organising committee member and IT team lead, Tunisian Space Association (TUNSA), Tunis, Tunisia',
  'thomas-jefferson-scholarship': 'Scholar and cultural ambassador for Tunisia, U.S. Department of State and IREX, University of Wyoming, USA',
  'presidents-list': 'Laramie, Wyoming, USA',
  'irex-panelist': 'Alumni panelist, IREX, Thomas Jefferson Scholarship Program (TJSP), Tunisia',
  'laramie-project': 'University of Wyoming, Laramie, Wyoming, USA',
  'wellness-ambassador': 'University of Wyoming Wellness Center, Laramie, Wyoming, USA',
  'latina-youth-conference': 'University of Wyoming, USA',
};
const activityText = {
  'presidents-list': '4.0 GPA in the fall semester of the exchange year.',
  'irex-panelist': 'Shared U.S. experience and practical tips with the next cohort of scholars.',
  'laramie-project': 'Acted the role of Zubaida Ula in the stage production.',
};
const activity = (x) => `<article class="keep">
  ${row(x.id === 'laramie-project' ? `Actress, ${x.title}` : x.title, x.dates)}
  <p class="org">${esc(orgLine[x.id] ?? x.organization)}</p>
  <p>${esc(activityText[x.id] ?? x.summary)}</p></article>`;
const honours = publicActivities.filter((x) => x.kind === 'honour').map(activity).join('');
const certs = publicActivities.filter((x) => x.kind === 'certification').map(activity).join('');
const others = publicActivities.filter((x) => !['honour', 'certification'].includes(x.kind)).map(activity).join('');

const pairs = (list) => `<dl>${list.map(([k, v]) => `<div class="keep"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Salma Borchani – Curriculum Vitae</title><style>
@font-face { font-family: 'Instrument Sans'; src: url('../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2') format('woff2'); font-weight: 400 700; }
@page { size: A4; margin: 16mm 18mm 18mm;
  @bottom-left { content: 'Salma Borchani, Curriculum Vitae'; font: 8pt 'Instrument Sans'; color: #52626e; }
  @bottom-right { content: counter(page) ' / ' counter(pages); font: 8pt 'Instrument Sans'; color: #52626e; } }
* { box-sizing: border-box; }
body { margin: 0; font: 9.8pt/1.45 'Instrument Sans', sans-serif; color: #18303f; }
a { color: #1f6f73; text-decoration: none; }
header { display: flex; justify-content: space-between; align-items: center; gap: 16pt; }
header img { width: 84pt; height: 84pt; border-radius: 50%; object-fit: cover; }
h1 { font-size: 27pt; line-height: 1.1; letter-spacing: -0.02em; margin: 0; color: #24465c; font-weight: 650; }
.title { font-size: 12.5pt; color: #1f6f73; margin: 2pt 0 7pt; font-weight: 500; }
.contact { font-size: 9pt; color: #52626e; }
h2 { font-size: 14pt; line-height: 1.2; font-weight: 650; color: #24465c; border-bottom: 1pt solid #b9c4cc; padding-bottom: 3pt; margin: 17pt 0 8pt; break-after: avoid; }
h3 { font-size: 10.6pt; font-weight: 650; margin: 0; }
p { margin: 0 0 2pt; orphans: 2; widows: 2; }
article { margin-bottom: 10pt; }
.keep { break-inside: avoid; }
.project .row, .project .org, .note { break-after: avoid; }
.project .field { break-inside: avoid; }
.note { margin-bottom: 8pt; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 14pt; }
.date { font-size: 9pt; color: #52626e; white-space: nowrap; }
.org { color: #24465c; font-weight: 500; }
.sub { color: #52626e; font-size: 9pt; font-weight: 400; }
ul { margin: 2pt 0 3pt; padding-left: 12pt; }
li { margin-bottom: 1.5pt; }
li::marker { color: #1f6f73; }
.field, dl > div { display: grid; grid-template-columns: 74pt 1fr; gap: 8pt; margin-top: 3pt; }
.field b { font-weight: 600; color: #52626e; font-size: 9pt; line-height: 1.58; }
.field ul { margin: 0; }
dl { margin: 0; } dt { font-weight: 600; } dd { margin: 0; }
dl > div { grid-template-columns: 128pt 1fr; margin: 0 0 5pt; }
</style></head><body>
<header><div><h1>${esc(profile.name)}</h1><p class="title">${esc(profile.title)}</p>
<p class="contact">${esc(profile.location)} &nbsp;|&nbsp; ${a(`mailto:${profile.email}`, profile.email)} &nbsp;|&nbsp; ${a(site)}<br>
${a(profile.links.linkedin)} &nbsp;|&nbsp; ${a(profile.links.github)}</p></div>
<img src="../public${profile.portrait.src}" alt="${esc(profile.portrait.alt)}"></header>
${section('Profile', `<p>${summary}</p>`)}
${section('Highlights', pairs(keyFacts))}
${section('Professional experience', experience)}
${section('Education', studies)}
${section('Publication', papers)}
${section('Professional and research projects', `<p class="sub note">Employer projects are described at a general level for confidentiality.</p>${projects}`)}
${section('GitHub projects', labs)}
${section('Skills', pairs([...publicSkillGroups.map((g) => [g.name, g.items.join(', ')]), ['Academic familiarity', academicFamiliarity.join(', ')]]))}
${section('Certifications', certs)}
${section('Honours and scholarships', honours)}
${section('Leadership, community and stage', others)}
${section('Languages', pairs(profile.languages.map((l) => [l.name, l.level])))}
${section('Working principles', pairs(profile.values.map((v) => [v.title, v.text
  .replace('I spend time on the problem, the data and the constraints before I pick', 'Time goes into the problem, the data and the constraints before picking')
  .replace('If there is no good way to test something, I build one.', 'If there is no good way to test something, build one.')
  .replace('I explain technical decisions', 'Technical decisions explained')])), 'keep')}
${section('Interests', pairs(interests))}
</body></html>`;

const tmp = join(root, 'resume-source', '.cv-full.tmp.html'); // next to the résumé source so relative URLs resolve
const out = join(root, 'resume-source', 'Salma_Borchani_CV_Full_EN.pdf');
writeFileSync(tmp, html);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, tagged: true });
} finally {
  await browser.close();
  rmSync(tmp);
}
console.log(`Wrote ${out}`);
