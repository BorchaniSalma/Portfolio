import type { ProfileTranslation } from '../../i18n/merge';

/** French translation of profile text. Settings (email, résumé, links) come from ../profile.ts. */
export const profileFr: ProfileTranslation = {
  title: 'Ingénieure IA & Data Scientist',
  altTitle: 'Ingénieure IA appliquée — recherche, machine learning & IA générative',
  location: 'Paris, France',
  currentRole: 'Ingénieure IA chez Sesame IT (Jizo AI)',
  hero: {
    greeting: 'Bonjour, je suis Salma Borchani.',
    statement:
      'Je transforme des problèmes complexes en systèmes d’IA fiables, en alliant curiosité scientifique, raisonnement mathématique et génie logiciel.',
    detail:
      'Je travaille entre machine learning, IA générative et data engineering — de la compréhension du problème et la conception d’une architecture jusqu’à la validation et au déploiement de la solution.',
  },
  tagline: 'La curiosité guide ma recherche. L’ingénierie la transforme en impact.',
  description:
    'Salma Borchani est ingénieure IA et data scientist à Paris. Elle travaille entre machine learning, IA générative, data engineering et recherche scientifique.',
  about: [
    'Je suis ingénieure IA et data scientist, basée à Paris, avec une formation en génie logiciel et une expérience de recherche appliquée en deep learning. J’ai toujours aimé les mathématiques et le fait de décortiquer des problèmes complexes : comprendre ce qui compte, questionner les hypothèses, explorer différentes approches et vérifier qu’une solution fonctionne vraiment.',
    'Mon parcours m’a menée de la recherche en imagerie scientifique aux États-Unis au data engineering pour une entreprise britannique, puis à l’IA appliquée à la cybersécurité en France. En chemin, j’ai travaillé aussi bien sur la classification d’images et la détection d’anomalies que sur des pipelines de données temps réel, la génération augmentée par la recherche (RAG) et l’inférence locale de modèles de langage.',
    'Ce qui me motive le plus, c’est de prendre en main un problème et de transformer une idée en quelque chose d’utile. J’aime autant la profondeur technique de la construction de systèmes que le défi d’expliquer des idées complexes à des interlocuteurs aux profils variés. Je veux continuer à progresser en tant qu’ingénieure tout en développant une vision plus large des liens entre technologie, produit et décisions business.',
  ],
  valuesIntro:
    'Je tiens à comprendre le pourquoi d’un problème, pas seulement à en implémenter le comment. J’aime concevoir des expériences, construire des systèmes dignes de confiance et partager ce que j’apprends. À terme, j’aimerais devenir une référence technique capable de guider des projets d’IA ambitieux tout en restant proche de l’ingénierie.',
  values: [
    { title: 'La curiosité avant les outils', text: 'Comprendre d’abord le problème, les données et les contraintes ; choisir la technologie ensuite.' },
    {
      title: 'Les preuves avant les hypothèses',
      text: 'Concevoir des expériences, créer les conditions de test qui manquent et vérifier qu’une solution fonctionne vraiment.',
    },
    {
      title: 'Fiabilité et confidentialité dès la conception',
      text: 'Contrôles d’intégrité, tests et rigueur de déploiement dès le départ — et maîtrise de la destination des données sensibles.',
    },
    {
      title: 'Responsabilité et initiative',
      text: 'Porter un problème des besoins jusqu’au déploiement, et construire l’infrastructure nécessaire quand elle n’existe pas encore.',
    },
    {
      title: 'Apprendre entre les disciplines',
      text: 'Imagerie astronomique, données sociales et sécurité réseau : des domaines différents, la même discipline — comprendre les données d’abord.',
    },
    {
      title: 'Une communication claire',
      text: 'Expliquer les décisions techniques aux ingénieurs, au management et aux équipes commerciales, dans les termes qui comptent pour chacun.',
    },
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant, professionnel' },
    { name: 'Français', level: 'Professionnel' },
  ],
  availability: { text: 'Ouverte aux échanges sur de nouvelles opportunités en ingénierie IA.' },
  resume: { label: 'Télécharger le CV (anglais)' },
  portrait: { alt: 'Portrait de Salma Borchani' },
};
