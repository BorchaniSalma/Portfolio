/**
 * Shared content types.
 *
 * Every piece of copy on the site lives in `src/content/*.ts` and follows
 * these types, so components never hard-code facts.
 *
 * Publication rule: anything marked `visibility: 'pending'` or `'private'`
 * is filtered out at build time and never reaches the HTML. Even so, do NOT
 * store confidential material (internal project names, internal metrics,
 * client data) in this repository: keep it outside the repo entirely and
 * only add it here once it has been cleared for publication.
 */

export type Visibility = 'public' | 'pending' | 'private';

export interface Link {
  label: string;
  href: string;
  /** Short description for screen readers when the label alone is ambiguous. */
  ariaLabel?: string;
}

export interface Metric {
  value: string;
  label: string;
  /** Who achieved it and where it comes from, e.g. "Research team · published paper". */
  attribution: string;
  visibility: Visibility;
}

export type ProjectCategory =
  | 'Generative AI'
  | 'ML Engineering'
  | 'Research'
  | 'Data Engineering'
  | 'Computer Vision';

export type ProjectKind = 'Professional' | 'Research' | 'Internship';

/** Visual flair: cybersecurity (Sesame IT work) or space (Wyoming research). */
export type Theme = 'cyber' | 'space';

export type Motif = 'retrieval' | 'survey' | 'simulation' | 'graph' | 'stream' | 'signal' | 'thermal';

export interface Project {
  slug: string;
  title: string;
  /** One sentence for cards. */
  summary: string;
  category: ProjectCategory;
  /** Secondary topics shown as small labels. */
  topics: string[];
  kind: ProjectKind;
  organization: string;
  dates: string;
  /** Sort key, newest first (YYYY-MM). */
  start: string;
  context: string;
  problem: string;
  contribution: string[];
  approach?: string[];
  /** Why the work matters / lessons / trade-offs. */
  insight?: string;
  stack: string[];
  /** Qualitative outcome, stated without unverified numbers. */
  outcome: string;
  metrics: Metric[];
  status: string;
  /** Confidentiality note shown on the case study. */
  confidentiality?: string;
  links: Link[];
  motif: Motif;
  theme?: Theme;
  featured: boolean;
  /** Homepage order for featured projects (lower first). */
  featuredOrder?: number;
  visibility: Visibility;
}

export interface Role {
  organization: string;
  team?: string;
  role: string;
  dates: string;
  start: string;
  location: string;
  country: Country;
  summary: string;
  highlights: string[];
  /** Slugs of related case studies. */
  projects: string[];
  theme?: Theme;
  visibility: Visibility;
}

export type Country = 'Tunisia' | 'United States' | 'United Kingdom' | 'France';

export interface Education {
  institution: string;
  shortName: string;
  credential: string;
  dates: string;
  location: string;
  notes: string[];
  honours?: string[];
}

export interface Publication {
  title: string;
  authorsShort: string;
  role: string;
  venue: string;
  venueNote: string;
  arxivId: string;
  url: string;
  laySummary: string;
  method: string;
  teamResult: Metric;
  /** Optional DOI — leave empty until verified on the journal's page. */
  doi?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
  /** Plain-language evidence: where these skills were used. */
  evidence: string;
  /** Project slugs that demonstrate the group. */
  projects: string[];
  visibility: Visibility;
}
