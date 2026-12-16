import { profile as profileEn } from '../content/profile';
import { projects as projectsEn, categoryOrder } from '../content/projects';
import { roles as rolesEn, education as educationEn, journey as journeyEn } from '../content/experience';
import { publications as publicationsEn } from '../content/research';
import { skillGroups as skillGroupsEn, academicFamiliarity as academicEn } from '../content/skills';
import { profileFr } from '../content/fr/profile';
import { projectsFr } from '../content/fr/projects';
import { rolesFr, educationFr, journeyFr } from '../content/fr/experience';
import { publicationsFr } from '../content/fr/research';
import { skillGroupsFr, academicFamiliarityFr } from '../content/fr/skills';
import { overlay } from './merge';
import { defaultLocale, locales, ui, type Locale } from './ui';

export { ui, locales, defaultLocale, type Locale };

/** Locale from the URL: /fr/... is French, everything else English. */
export function getLocale(url: URL): Locale {
  return url.pathname === '/fr' || url.pathname.startsWith('/fr/') ? 'fr' : 'en';
}

/** Prefix a site path for the given locale. Anchors are preserved. */
export function localize(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return path === '/' ? '/fr/' : `/fr${path.startsWith('/') ? path : `/${path}`}`;
}

/** The same page in the other language. */
export function alternatePath(url: URL, target: Locale): string {
  const bare = url.pathname.replace(/^\/fr(?=\/|$)/, '') || '/';
  return localize(target, bare);
}

const isPublic = <T extends { visibility: string }>(x: T) => x.visibility === 'public';

/** All content for a locale, with private and pending items removed. */
export function getContent(locale: Locale) {
  const fr = locale === 'fr';
  const profile = fr ? overlay(profileEn, profileFr) : profileEn;

  const projects = projectsEn
    .filter(isPublic)
    .map((p) => (fr ? overlay(p, projectsFr[p.slug]) : p))
    .map((p) => ({ ...p, metrics: p.metrics.filter(isPublic) }));
  const featured = projects.filter((p) => p.featured).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
  const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

  const roles = rolesEn.filter(isPublic).map((r) => (fr ? overlay(r, rolesFr[r.start]) : r));
  const education = educationEn.map((e) => (fr ? overlay(e, educationFr[e.shortName]) : e));
  const journey = journeyEn.map((j) => {
    const t = fr ? journeyFr[j.country] : undefined;
    return { ...j, label: t?.label ?? j.country, period: t?.period ?? j.period, chapter: t?.chapter ?? j.chapter };
  });
  const publications = publicationsEn.map((p) => (fr ? overlay(p, publicationsFr[p.arxivId]) : p));
  const skillGroups = skillGroupsEn.filter(isPublic).map((g) => (fr ? overlay(g, skillGroupsFr[g.name]) : g));
  const academicFamiliarity = fr ? academicFamiliarityFr : academicEn;

  return { locale, t: ui[locale], profile, projects, featured, projectBySlug, roles, education, journey, publications, skillGroups, academicFamiliarity, categoryOrder };
}

export type Content = ReturnType<typeof getContent>;
