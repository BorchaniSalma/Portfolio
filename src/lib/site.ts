import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from '../content/profile';

/** Résumé button is shown only if enabled AND the PDF really exists in /public. */
export const resumeAvailable = (() => {
  if (!profile.resume.enabled) return false;
  return existsSync(join(process.cwd(), 'public', profile.resume.path.replace(/^\//, '')));
})();

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Research', href: '/research/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
];

/** External links that are confirmed in the brief. */
export const socialLinks = () => {
  const links: { label: string; href: string; kind: 'linkedin' | 'github' | 'email' }[] = [];
  if (profile.publishEmail) links.push({ label: 'Email', href: `mailto:${profile.email}`, kind: 'email' });
  links.push({ label: 'LinkedIn', href: profile.links.linkedin, kind: 'linkedin' });
  links.push({ label: 'GitHub', href: profile.links.github, kind: 'github' });
  return links;
};
