# Content approval checklist

Decisions were collected in conversation on 14 Dec 2026. This file records them, with what is still open.

## Still open

- [ ] **Résumé PDF:** upload the final one-page English résumé, without a phone number. The download button appears automatically once it is at `public/resume/Salma_Borchani_Resume_EN.pdf`.
- [ ] **Click the external links yourself.** The build sandbox could not reach them:
  - LinkedIn: https://www.linkedin.com/in/salma-borcheni/ (note the "borcheni" spelling)
  - GitHub: https://github.com/BorchaniSalma
  - Paper: https://arxiv.org/abs/2507.12784
- [ ] **Review the French text** (`src/content/fr/*.ts` and the `fr` block in `src/i18n/ui.ts`), especially job titles and the paper summary.
- [ ] **Check the new metric wording** on the Wyoming case study:
  - "+15%: relative improvement in detection accuracy over the baseline approach"
  - "92%: accuracy of an image-distortion classification model, evaluated on 10,000 images"
- [ ] Optional: the paper's DOI (`doi` in `src/content/research.ts`) and the full author list.
- [ ] **Explicit go-ahead to deploy on Netlify**, after creating a GitHub repository for the site.

## Decided

| Item | Decision |
|---|---|
| Public email | **Shown** (sborcheni@gmail.com) in the contact section, footer and structured data |
| "Open to opportunities" note | **On**, in the hero and the contact section (`profile.availability`) |
| Portrait | **Monogram**, no photo |
| Employer names and generic Sesame IT project descriptions | **Approved as they are** |
| Internal RAG project name and index figures | **Not cleared: kept off the site and out of the repository** |
| Synapse AI 30% GPU activation-time reduction | **Shown**, labelled as a reported result and not an overall latency or cost figure |
| Current role wording | **Approved** |
| Journal | **Published** in the Open Journal of Astrophysics. The "as reported" caveat was removed |
| Paper lay summary | **Approved** |
| Wyoming internship figures (+15% relative, 92% on 10,000 images) | **Shown**, labelled as your internship results and separate from the paper |
| Sagemcom 90% figure | **Not shown** |
| Skills list | **Approved** |
| Hosting | **Netlify**, starting on a free `*.netlify.app` address |
| Domain | None yet; one can be added later in Netlify |
| French version | **Added** (`/fr/…`) |
| Design | Approved, with **cybersecurity flair** on Sesame IT work and **space flair** on the Wyoming research |
