/**
 * Hidden easter eggs. Found eggs are remembered in localStorage and
 * counted in the universe's HUD.
 *
 *  konami  ↑↑↓↓←→←→BA anywhere       → meteor shower
 *  tea     type "tea" (or "thé")     → tea time (Salma drinks tea, never coffee)
 *  sudo    type "sudo"               → a cybersecurity joke
 *  star    click a shooting star     → make a wish
 *  singer  click the avatar 5× fast  → she sings (badly, as promised)
 *  tennis  hit the tennis-ball moon of The Stage
 *  comet   catch the comet that crosses the universe
 */
import type { Locale } from '../i18n/ui';

export const eggIds = ['konami', 'tea', 'sudo', 'star', 'singer', 'tennis', 'comet'] as const;
export type EggId = (typeof eggIds)[number];

export interface EggText { name: string; line: string }

export const eggs: Record<Locale, { found: (name: string, n: number, total: number) => string; all: string; counter: (n: number, total: number) => string; sound: { on: string; off: string }; eggs: Record<EggId, EggText> }> = {
  en: {
    found: (name, n, total) => `🥚 Easter egg found: ${name} (${n}/${total})`,
    all: 'You found every secret in my universe. You’re officially a legend. 🌟',
    counter: (n, total) => `🥚 ${n} / ${total} secrets found`,
    sound: { on: 'Turn sound off', off: 'Turn sound on' },
    eggs: {
      konami: { name: 'Meteor shower', line: 'Whoa, a meteor shower! You know the secret code. 🌠' },
      tea: { name: 'Tea time', line: 'Tea time! 🍵 Never coffee, always tea.' },
      sudo: { name: 'Permission denied', line: 'Nice try 😏 sudo won’t work here: I do cybersecurity.' },
      star: { name: 'Wish upon a star', line: 'You caught a shooting star! Make a wish ✨' },
      singer: { name: 'The singer', line: '🎶 La la laaa… I warned you: I love singing, but my voice doesn’t love me back.' },
      tennis: { name: 'Out!', line: 'Out! 🎾 Told you I love tennis… and I’m terrible at it.' },
      comet: { name: 'Comet catcher', line: 'You caught the secret comet! ☄️ Not everyone looks up.' },
    },
  },
  fr: {
    found: (name, n, total) => `🥚 Easter egg trouvé : ${name} (${n}/${total})`,
    all: 'Vous avez trouvé tous les secrets de mon univers. Officiellement une légende. 🌟',
    counter: (n, total) => `🥚 ${n} / ${total} secrets trouvés`,
    sound: { on: 'Couper le son', off: 'Activer le son' },
    eggs: {
      konami: { name: 'Pluie d’étoiles filantes', line: 'Waouh, une pluie d’étoiles filantes ! Vous connaissez le code secret. 🌠' },
      tea: { name: 'L’heure du thé', line: 'L’heure du thé ! 🍵 Jamais de café, toujours du thé.' },
      sudo: { name: 'Accès refusé', line: 'Bien essayé 😏 sudo ne marche pas ici : je fais de la cybersécurité.' },
      star: { name: 'Fais un vœu', line: 'Vous avez attrapé une étoile filante ! Faites un vœu ✨' },
      singer: { name: 'La chanteuse', line: '🎶 La la laaa… Je vous avais prévenus : j’adore chanter, mais ma voix ne m’aime pas.' },
      tennis: { name: 'Faute !', line: 'Faute ! 🎾 J’adore le tennis… et je suis nulle.' },
      comet: { name: 'Chasseuse de comètes', line: 'Vous avez attrapé la comète secrète ! ☄️ Tout le monde ne lève pas les yeux.' },
    },
  },
};
