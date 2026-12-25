import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from '../content/profile';
import { localize, ui, type Locale } from '../i18n';

/** Résumé button is shown only if enabled AND the PDF really exists in /public. */
export const resumeAvailable = (() => {
  if (!profile.resume.enabled) return false;
  return existsSync(join(process.cwd(), 'public', profile.resume.path.replace(/^\//, '')));
})();

export const navFor = (locale: Locale) => {
  const t = ui[locale].nav;
  return [
    { label: t.world, href: localize(locale, '/world/') },
    { label: t.work, href: localize(locale, '/work/') },
    { label: t.research, href: localize(locale, '/research/') },
    { label: t.about, href: localize(locale, '/about/') },
    { label: t.contact, href: localize(locale, '/world/#p-comms') },
  ];
};

/** External links confirmed in the brief, plus email when published. */
export const socialLinks = (locale: Locale = 'en') => {
  const links: { label: string; href: string; kind: 'linkedin' | 'github' | 'email' }[] = [];
  if (profile.publishEmail) links.push({ label: ui[locale].contact.email, href: `mailto:${profile.email}`, kind: 'email' });
  links.push({ label: 'LinkedIn', href: profile.links.linkedin, kind: 'linkedin' });
  links.push({ label: 'GitHub', href: profile.links.github, kind: 'github' });
  return links;
};
