# Content approval checklist

The site is built and tested locally but **not deployed**. Each item below is currently hidden, generic
or unverified on purpose, as the brief requires. Tick an item once you have decided on it. The "How"
column says what to change.

Items marked ⚠ refer to details in your private brief (§ numbers) that are deliberately **not** stored
in this repository.

## Identity & contact

| ☐ | Item | Current state | How |
|---|---|---|---|
| ☐ | Public email address | Hidden. Contact uses LinkedIn and GitHub only | `profile.ts` → `publishEmail: true` |
| ☐ | "Open to opportunities" note | Off | `profile.ts` → `availability.enabled` (edit the text too) |
| ☐ | Portrait | None, so a monogram is shown | Add a real photo, then set `profile.portrait` |
| ☐ | Résumé PDF (English, one page, no phone number) | Button hidden until the file exists | Add `public/resume/Salma_Borchani_Resume_EN.pdf` |
| ☐ | Work authorisation line (optional) | Not shown | Ask me to add it to About or Contact if wanted |
| ☐ | Hero, About and Values copy | Uses the brief's recommended text verbatim. Values items are short paraphrases of the brief's themes | `profile.ts` |
| ☐ | Personal interests or hobbies | None (not invented) | Add your own paragraph to `profile.about` |

## Links: please click each one yourself

The build sandbox could not reach these hosts, so they were not checked.

| ☐ | Link |
|---|---|
| ☐ | LinkedIn: https://www.linkedin.com/in/salma-borcheni/ (note the "borcheni" spelling) |
| ☐ | GitHub: https://github.com/BorchaniSalma |
| ☐ | Paper: https://arxiv.org/abs/2507.12784 |
| ☐ | Public GitHub repositories to link from projects: none linked today |

## Employer projects (Sesame IT / Jizo AI, Synapse AI): confidential by default

| ☐ | Item | Current state |
|---|---|---|
| ☐ | Mentioning the employer names Sesame IT, Jizo AI and Synapse AI next to the project descriptions | Shown, as on your CV |
| ☐ | Private AI for Engineering Knowledge: generic description (based on the brief's fallback, plus the contribution list from §4) | Shown, with status "In development" |
| ☐ | ⚠ Its internal project name (§4) | Not used anywhere |
| ☐ | ⚠ Its index-validation metrics (§4) | Not stored. If cleared, add all three together, labelled "Index validation snapshot" |
| ☐ | ⚠ Infrastructure and model details (§4 stack, §6 "Local AI infrastructure") | Not shown. Only generic tags such as "Local LLM inference", "PostgreSQL" and "pgvector" |
| ☐ | Conceptual architecture diagram | Not shown. Rendered as a text "Approach" list only |
| ☐ | Enterprise network security project: generic description, MITRE ATT&CK and CRAG mentioned | Shown |
| ☐ | Automated network simulation project: generic description | Shown |
| ☐ | Real-time OT cybersecurity (internship): "Deployed to pre-production and production" | Shown, as on the résumé |
| ☐ | ⚠ Synapse AI GPU cold-start figure (§3 / §4) | Not shown. The text says "worked on GPU cold-start optimisation" without a number |

## Research & education

| ☐ | Item | Current state |
|---|---|---|
| ☐ | Journal "Open Journal of Astrophysics" | Shown with the note "Journal as reported in résumé" |
| ☐ | DOI and journal landing page | Not added. Verify, then set `doi` in `research.ts` |
| ☐ | Author line "Yufeng Luo et al., including Salma Borchani" | Shown. The full author list could be added from the paper |
| ☐ | 780 exposures result | Shown, explicitly attributed to the research team |
| ☐ | Lay summary and method description of the paper | Written from the brief. Check the wording is accurate |
| ☐ | ⚠ Internship-specific accuracy figures (§3 Wyoming) | Not shown. Need exact evaluation definitions first |
| ☐ | ⚠ Sagemcom accuracy figure (§3 / §4) | Not shown. Needs metric definition and employer permission |
| ☐ | GPA 4.0/4.0 and President's Honor Roll | Shown (approved credibility signal in the brief) |
| ☐ | Paper figure as an illustration | Not used. An abstract tile motif is used instead. A real figure needs licence or permission checks |

## Skills

| ☐ | Item |
|---|---|
| ☐ | Skill groups in `skills.ts` (all from brief §6, none of the excluded list). Remove anything you'd rather not be asked about in interviews |
| ☐ | "C++: academic familiarity" line |

## Launch decisions

| ☐ | Item |
|---|---|
| ☐ | Domain name, then set `SITE_URL` (enables canonical URLs and the sitemap) |
| ☐ | Hosting choice (Netlify, Vercel, Cloudflare Pages or GitHub Pages) |
| ☐ | Design direction approved (palette, typography, hero illustration) |
| ☐ | French version wanted? |
| ☐ | **Explicit go-ahead to deploy** |
