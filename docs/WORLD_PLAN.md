# "Salma's Universe": plan to turn the portfolio into an explorable world

## The concept

The current site already has two worlds: **space** (Wyoming research) and **cyber** (Sesame IT). The new version turns your whole journey into a **small universe you explore like a game**:

> You land on a **launchpad**. Your avatar guide watches your cursor and talks to you. You press **"Dive into my world"**, a countdown starts, the camera zooms through the stars, and you arrive at a **star map**. Each planet is a chapter of your life: your origins, research, the stage, data, cyber and the lab. You visit them in any order, collect badges, and the guide comments along the way.

Why a space universe:
- It connects everything you've done: TUNSA and the Japanese space agency, astronomical imaging research, and "exploring" your projects.
- It keeps the visual identity already built (stars, constellations, orbit arcs).
- It feels like a game without hiding the content.

### Guiding principles
1. **Fun first, but a recruiter finds the essentials in 30 seconds.** A **"Classic view"** switch is always visible. It shows today's clean pages, which also remain what search engines index.
2. **Light and fast.** SVG, CSS and a little TypeScript. No heavy 3D engine for version 1.
3. **Works for everyone.** Keyboard navigation, screen readers, `prefers-reduced-motion` (animations become simple fades), phones and touch screens.
4. **Bilingual.** Every line the guide says exists in English and French, like the rest of the site.
5. **Content stays in `src/content/`.** Adding a new activity later means editing a file, not writing new code.

---

## The world map

| Planet / place | What it holds | Look and feel | Guide's line on arrival |
|---|---|---|---|
| 🚀 **Launchpad** (home) | Avatar, short intro, "Dive into my world", Classic view switch | Today's hero, night sky | "Hi! Ready for a trip?" |
| 🌍 **Origins**: Tunisia | INSAT, first computer-vision work (Sagemcom), **TUNSA**: IT team lead, work with the **Japanese space agency** | Warm desert dusk, Mediterranean blue | "This is where it all started." |
| 🔭 **Observatory**: Wyoming | Deep-learning research, ARNIQA on DECam images, the photometry (Flux) work, **the published paper**, GPA 4.0 / President's Honor Roll | The existing "space" theme: telescope, constellations | "Want to see what bad telescope images look like?" |
| 🎭 **The Stage**: passions | **Theater in Wyoming**, **volunteering at the wellness center**, **leadership certifications**, hobbies (more added later) | Spotlights, curtains, warm colours | "Lights on! This is the other side of me." |
| 🌐 **Data Nebula**: London | Synapse AI (real-time Beam pipelines, Memgraph graphs, LangGraph agents), Taxi pipeline, Big Data Lambda pipeline | Flowing particle streams | "Data never sleeps here." |
| 🛡️ **Cyber Station**: Paris | Sesame IT (anomaly detection, CRAG, private AI), DevSecOps pipeline, Semgrep, Kerberos, Secure Chatroom | The existing "cyber" theme: hex grid, shield | "Shields up. Let's talk security." |
| 🧪 **The Lab**: all projects | **Every** project, filterable by Data Eng / ML Eng / MLOps / GenAI / Research / DevOps / Security, with links to GitHub | Workbench full of cards ("inventory") | "Every experiment I've run. Pick one!" |
| 📡 **Comms Tower**: contact | Email, LinkedIn, résumé, availability | Antenna sending signals | "Send a signal, I'll answer!" |

---

## The avatar guide: behaviour script

**Avatar style: you decide** (see Phase 0). An illustrated SVG avatar is recommended: eyes that move on a real photo look strange.

| Trigger | Reaction |
|---|---|
| Cursor moves | Pupils follow the cursor (smoothed). The head tilts slightly. |
| Cursor goes **right** | Waves: "Hi! 👋" |
| Cursor goes **left** | "How are you today?" |
| Cursor goes **up** | Looks up: "Looking at the stars? Me too ✨" |
| Cursor goes **down** | "There's more below… or dive in!" |
| Cursor over the avatar | Blinks and smiles: "Hehe, that tickles." |
| Click on the avatar | A random fun fact from a list you write (e.g. "I've lived in 4 countries"). |
| Hover on "Dive into my world" | Eyes go wide: "Oh, you're going in?" |
| Click "Dive into my world" | "Buckle up… 3… 2… 1… Here we go! 🚀" Avatar puts on a helmet, the camera zooms into the stars, and the star map appears. |
| No movement for 10 s | Yawns, then "Still there? 😴" |
| Visitor comes back to the tab | "Welcome back!" |
| Arriving on a planet | That planet's line (table above). |
| All planets visited | Confetti: "You've explored my whole universe! 🏆" |
| Phone (no cursor) | Eyes follow your finger, or the phone's tilt if allowed. Messages appear on tap. |
| Reduced-motion setting | Eyes stay still, messages appear without animation. |

Rules: one speech bubble at a time, a short pause between messages so it never spams, and no sound unless the visitor turns it on.

---

## Game layer (light, optional to the visitor)

- **Exploration meter**: "Planets discovered: 3/8" in a corner. Progress is saved in the browser (localStorage).
- **Badges**: "Stargazer" (visited the Observatory), "Stage fright" (visited the Stage), "Full stack explorer" (every planet), "Bug hunter" (found the easter egg).
- **Keyboard travel**: arrows or WASD move between planets on the map, Enter lands, Esc goes back to the map.
- **Mini-map** always available to jump anywhere.
- **Easter eggs**: the Konami code launches a shooting-star shower, and typing "hello" makes the avatar answer.
- **Sound** (off by default): soft ambient tone and small UI sounds.

---

## Tasks

Effort: S = a few hours · M = about a day · L = several days.
Each task ends with something you can see and test. Phases 1 and 2 can run in parallel.

### Phase 0: decisions and content (you) 🧑‍🚀
- [ ] **T0.1 Choose the avatar style** (S). One of:
  a) a simple cartoon SVG avatar built in code (I can draw it, inspired by your photo: hair, glasses or not, colours);
  b) an illustration you commission or draw, delivered as an SVG with separate layers for eyes and pupils;
  c) a ready avatar from a tool (e.g. a Notion-style or Ready Player Me character) exported as SVG.
- [ ] **T0.2 Send your LinkedIn content** (S). Either *LinkedIn → Settings → Data privacy → Get a copy of your data* (choose Profile, Positions, Certifications, Volunteering, Honors), or *Profile → More → Save to PDF*, or paste the sections into the chat.
- [ ] **T0.3 For each activity, write 2–3 lines and gather 1–2 photos you're happy to publish**: theater, wellness center, leadership certifications, TUNSA and the JAXA project. Include the exact name of the JAXA programme and your role, so the site states it accurately.
- [ ] **T0.4 Write 8–10 fun facts** for the avatar and approve the guide's lines (EN + FR).
- [ ] **T0.5 Decide what stays private** (e.g. Sesame IT details already follow the site's visibility rules).

### Phase 1: the avatar guide (quick win on the current home page)
- [ ] **T1.1 Avatar component** (M). `src/components/Avatar.astro` + a small script: SVG avatar with eye tracking, blinking and idle animation. Acceptance: smooth at 60 fps, under 15 KB of JS, works with mouse, touch and keyboard focus.
- [ ] **T1.2 Speech bubble engine** (M). Reads its lines from `src/content/guide.ts` (EN/FR). Handles triggers (direction, idle, hover, return, click), one bubble at a time, with cooldowns. Screen readers get a polite live region; it's off in reduced-motion mode.
- [ ] **T1.3 Put it in the hero** (S). Replace the static portrait in the current hero, add the "Dive into my world" button, keep the existing buttons.
➡️ *Shippable on its own: the site is already more fun after Phase 1.*

### Phase 2: content for the whole world
- [ ] **T2.1 Activities content model** (S). New type `Activity` (theater, volunteering, leadership, association, certification, hobby) with role, dates, place, story, photos, planet and visibility. Files `src/content/activities.ts` and `fr/activities.ts`.
- [ ] **T2.2 Add every project** (M). Extend the categories (MLOps, DevOps, Cybersecurity) and kinds (Personal, Academic, Team). Add `github` links. Import the ~17 projects from the GitHub report, marking course and team projects honestly.
- [ ] **T2.3 Add your LinkedIn activities** (S–M, after T0.2/T0.3). Fill `activities.ts`, optimise the photos (WebP, sizes).
- [ ] **T2.4 Planet registry** (S). `src/content/world.ts` lists each planet: name, colours, position on the map, guide line and which content it pulls in. A new planet later = one entry.

### Phase 3: the universe map and the dive
- [ ] **T3.1 The dive transition** (M). Countdown, avatar helmet, zoom through a star tunnel (CSS/SVG, using the View Transitions API that Astro supports). Falls back to a simple fade in reduced-motion mode.
- [ ] **T3.2 Star map hub** (L). New page `/world/`: planets placed on orbits, slow parallax with the cursor, hover shows the planet name and a teaser, the guide sits in a corner. Mouse, touch and keyboard navigation.
- [ ] **T3.3 Classic view switch** (S). A toggle in the header between "World" and "Classic". The choice is remembered. Classic = the current pages.

### Phase 4: the planets
- [ ] **T4.1 Planet page template** (M). Shared layout: themed background, the guide's arrival line, content sections, "back to map", "next planet".
- [ ] **T4.2 Origins** (M) · **T4.3 Observatory** (M; re-uses the research page) · **T4.4 The Stage** (M; photo gallery, spotlight effect following the cursor) · **T4.5 Data Nebula** (M) · **T4.6 Cyber Station** (M) · **T4.7 Comms Tower** (S).
- [ ] **T4.8 The Lab** (L). All projects as an interactive inventory: filter by category and skill, search, click a card to see the details, links to case studies and GitHub.

### Phase 5: the game layer
- [ ] **T5.1 Exploration meter + badges** (M). Saved in localStorage, with a small "achievement unlocked" toast.
- [ ] **T5.2 Keyboard travel + mini-map** (M).
- [ ] **T5.3 Easter eggs** (S) and **optional sound** (S, off by default).

### Phase 6: polish and launch
- [ ] **T6.1 Phones and tablets** (M): touch gestures, smaller map, tilt support.
- [ ] **T6.2 Accessibility pass** (S–M): keyboard paths, focus order, contrast, screen-reader labels, reduced motion.
- [ ] **T6.3 Performance budget** (S): Lighthouse ≥ 90, home JS under 50 KB, images lazy-loaded.
- [ ] **T6.4 French version** of all new text (S).
- [ ] **T6.5 SEO and sharing** (S): the classic pages stay indexable, plus a new share image (og.png) showing the universe.
- [ ] **T6.6 Test on Netlify preview** and launch (S).

---

## Suggested order

1. **Week 1**: Phase 0 (you) + Phase 1 (avatar on the current home page) → first visible result.
2. **Week 2**: Phase 2 (all content) + T3.1 (the dive).
3. **Weeks 3–4**: rest of Phase 3 and the planets (Phase 4).
4. **Week 5**: game layer + polish + launch.

## Later ideas (version 2)
- Optional 3D planets (Three.js), loaded only on desktop.
- **"Ask my avatar"**: a small chat where the guide answers questions about your experience using your own content (RAG). It doubles as a GenAI showcase project.
- A "Mission log" blog planet for articles.
- A guestbook where visitors leave a star on the map.
