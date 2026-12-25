/**
 * What the avatar guide says, in both languages.
 * Edit the lines here; the AvatarGuide component reads them.
 * Keep each line short: it has to fit in a small speech bubble.
 */
import type { Locale } from '../i18n/ui';

export interface GuideLines {
  /** Said once, shortly after the page loads. */
  greet: string;
  /** Same, on touch screens (no cursor). */
  greetTouch: string;
  /** Cursor settles to the right / left / above / below the avatar. */
  right: string[];
  left: string[];
  up: string[];
  down: string[];
  /** Cursor over the avatar, and over the "Dive" button. */
  hoverMe: string[];
  hoverDive: string[];
  /** No movement for a while, and coming back to the tab. */
  idle: string[];
  back: string[];
  /** Shown one after the other when the avatar is clicked. */
  facts: string[];
  /** The dive: first line, three countdown steps, last line. */
  countdown: [string, string, string, string, string];
  /** Small label above the countdown, and the skip button. */
  launchLabel: string;
  skip: string;
  /** Accessible name of the illustration. */
  label: string;
  /** Small hint under the avatar. */
  hint: string;
}

export const guide: Record<Locale, GuideLines> = {
  en: {
    greet: "Hi! I'm Salma 👋 Move your cursor around!",
    greetTouch: "Hi! I'm Salma 👋 Tap me for a fun fact!",
    right: ['Hi! 👋', 'Hey there! 👋', 'Oh hi, nice to meet you!'],
    left: ['How are you today?', 'Everything good on your side?'],
    up: ['Looking at the stars? Me too ✨', 'I used to study those, you know 🔭'],
    down: ["There's more below… or dive in!", 'Psst… the button is right there 👉'],
    hoverMe: ['Hehe, that tickles 😄', "Yes, that's me!"],
    hoverDive: ["Oh, you're going in? 👀", 'Ready when you are!'],
    idle: ['Still there? 😴', '*yawns*… take your time'],
    back: ['Welcome back! 🎉', 'You came back! I knew it.'],
    facts: [
      "Fun fact: I love music… but trust me, you don't want to hear me sing 🎤",
      'I always dreamt of being a pharmacist. Look at me now 💊➡️🤖',
      'Travelling and discovering cultures is my thing. I have lived in 4 countries so far 🌍',
      "I'm not into sports, except tennis. I'm terrible at it, but I love it 🎾",
      'Thrillers are my favourite books. Freida McFadden is my queen 📚',
      "I don't drink coffee. Tea, always 🍵",
      'My second dream job? Actress 🎭 I played Zubaida Ula in The Laramie Project!',
    ],
    countdown: ['Buckle up…', '3', '2', '1', 'Here we go! 🚀'],
    launchLabel: 'Launch sequence',
    skip: 'Skip',
    label: 'Illustrated avatar of Salma, smiling, with long wavy brown hair and a green hoodie',
    hint: 'psst… click me',
  },
  fr: {
    greet: 'Salut ! Moi, c’est Salma 👋 Bouge ton curseur !',
    greetTouch: 'Salut ! Moi, c’est Salma 👋 Touche-moi pour un fun fact !',
    right: ['Coucou ! 👋', 'Salut ! 👋', 'Oh, enchantée !'],
    left: ['Comment ça va aujourd’hui ?', 'Tout va bien de ton côté ?'],
    up: ['Tu regardes les étoiles ? Moi aussi ✨', 'Je les ai étudiées, tu sais 🔭'],
    down: ['Il y a plus bas… ou plonge !', 'Psst… le bouton est juste là 👉'],
    hoverMe: ['Hihi, ça chatouille 😄', 'Oui, c’est moi !'],
    hoverDive: ['Oh, tu y vas ? 👀', 'Prête quand tu veux !'],
    idle: ['Toujours là ? 😴', '*bâille*… prends ton temps'],
    back: ['Re-bonjour ! 🎉', 'Tu es revenu·e ! Je le savais.'],
    facts: [
      'Fun fact : j’adore la musique… mais crois-moi, tu ne veux pas m’entendre chanter 🎤',
      'J’ai toujours rêvé d’être pharmacienne. Et regarde-moi maintenant 💊➡️🤖',
      'Voyager et découvrir des cultures, c’est mon truc. J’ai vécu dans 4 pays 🌍',
      'Je ne suis pas sportive, sauf pour le tennis. Je suis nulle, mais j’adore 🎾',
      'Mes livres préférés ? Les thrillers. Freida McFadden est ma reine 📚',
      'Je ne bois pas de café. Du thé, toujours 🍵',
      'Mon deuxième métier de rêve ? Actrice 🎭 J’ai joué Zubaida Ula dans The Laramie Project !',
    ],
    countdown: ['Attache ta ceinture…', '3', '2', '1', 'C’est parti ! 🚀'],
    launchLabel: 'Séquence de lancement',
    skip: 'Passer',
    label: 'Avatar illustré de Salma, souriante, avec de longs cheveux bruns ondulés et un sweat vert',
    hint: 'psst… clique sur moi',
  },
};
