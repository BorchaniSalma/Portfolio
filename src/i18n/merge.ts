import type { Education, Metric, Project, Publication, Role, SkillGroup } from '../content/types';
import type { Profile } from '../content/profile';

type DeepPartial<T> = T extends (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { -readonly [K in keyof T]?: DeepPartial<T[K]> }
    : T;

type MetricText = Pick<Metric, 'label' | 'attribution'>;

export type ProjectTranslation = Partial<
  Pick<Project, 'title' | 'summary' | 'topics' | 'organization' | 'dates' | 'context' | 'problem' | 'contribution' | 'approach' | 'insight' | 'outcome' | 'status' | 'confidentiality'>
> & { metrics?: Partial<MetricText>[]; links?: { label: string }[] };

export type RoleTranslation = Partial<Pick<Role, 'organization' | 'team' | 'role' | 'dates' | 'location' | 'summary' | 'highlights'>>;
export type EducationTranslation = Partial<Pick<Education, 'institution' | 'credential' | 'dates' | 'location' | 'notes' | 'honours'>>;
export type JourneyTranslation = { label: string; period: string; chapter: string };
export type PublicationTranslation = Partial<Pick<Publication, 'authorsShort' | 'role' | 'venue' | 'venueNote' | 'laySummary' | 'method'>> & {
  teamResult?: Partial<MetricText>;
};
export type SkillGroupTranslation = Partial<Pick<SkillGroup, 'name' | 'items' | 'evidence'>>;
export type ProfileTranslation = DeepPartial<
  Pick<Profile, 'title' | 'altTitle' | 'location' | 'currentRole' | 'hero' | 'tagline' | 'description' | 'about' | 'valuesIntro' | 'values' | 'languages' | 'portrait'>
> & { availability?: { text: string }; resume?: { label: string } };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Overlay a translation on a base record.
 * - objects merge key by key
 * - arrays of objects merge item by item (by position)
 * - arrays of strings and scalar values are replaced
 * Anything the translation leaves out falls back to the English value.
 */
export function overlay<T>(base: T, tr: unknown): T {
  if (tr === undefined || tr === null) return base;
  if (Array.isArray(base) && Array.isArray(tr)) {
    if (base.length && isObj(base[0])) return base.map((b, i) => overlay(b, tr[i])) as T;
    return tr as T;
  }
  if (isObj(base) && isObj(tr)) {
    const out: Record<string, unknown> = { ...base };
    for (const k of Object.keys(tr)) out[k] = overlay((base as Record<string, unknown>)[k], tr[k]);
    return out as T;
  }
  return tr as T;
}
