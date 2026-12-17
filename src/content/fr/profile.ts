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
<<<<<<< HEAD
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
=======
      'Je conçois des systèmes de machine learning et d’IA, et j’aime bien comprendre un problème avant d’écrire la moindre ligne de code.',
    detail:
      'Aujourd’hui, c’est de l’IA appliquée à la sécurité réseau chez Sesame IT, à Paris. Avant cela, j’ai construit des pipelines de données pour une entreprise basée à Londres et fait de la recherche en deep learning sur des images de relevés astronomiques, dans le Wyoming.',
  },
  tagline: 'Ingénieure IA à Paris, avec un passé de recherche et des réflexes d’ingénieure.',
  description:
    'Salma Borchani est ingénieure IA et data scientist à Paris. Elle travaille entre machine learning, IA générative, data engineering et recherche scientifique.',
  about: [
    'Je suis ingénieure IA et data scientist à Paris. J’ai suivi une formation d’ingénieure en génie logiciel à l’INSAT, à Tunis, et j’ai toujours aimé les maths, surtout le moment où l’on démonte un problème compliqué : voir ce qui compte, questionner les hypothèses, essayer plusieurs pistes et vérifier que la réponse tient vraiment.',
    'Pendant mon année d’échange à l’Université du Wyoming, j’ai entraîné des modèles à repérer les expositions défectueuses dans des images de relevés astronomiques, un travail qui a abouti à un article dont je suis co-autrice. J’ai ensuite travaillé à distance comme data engineer pour Synapse AI, à Londres, sur des pipelines en streaming, des graphes de relations et des agents LLM. Depuis 2025, je suis chez Sesame IT à Paris, où j’applique le machine learning et la recherche d’information à la sécurité réseau, d’abord en stage, aujourd’hui en CDI.',
    'Ce que je préfère, c’est porter un problème du début à la fin : comprendre ce qu’on me demande vraiment, le construire, puis l’expliquer à des gens qui n’ont pas besoin des détails internes. Je veux continuer à progresser techniquement, et je m’intéresse aussi à l’autre côté, là où les choix techniques rencontrent le produit et les décisions business.',
  ],
  valuesIntro:
    'Je préfère comprendre pourquoi un problème existe plutôt que de foncer vers une solution. Concrètement, cela veut dire concevoir des expériences, construire des choses sur lesquelles on peut compter et partager ce que j’apprends. À plus long terme, j’aimerais être la personne vers qui une équipe se tourne pour les questions d’IA difficiles, sans lâcher le travail concret.',
  values: [
    { title: 'Le problème d’abord, les outils ensuite', text: 'Je prends le temps de comprendre le problème, les données et les contraintes avant de choisir un modèle ou un framework.' },
    {
      title: 'Vérifier plutôt que supposer',
      text: 'S’il n’existe pas de bon moyen de tester quelque chose, j’en construis un. Chez Sesame IT, cela a donné un environnement de simulation réseau.',
    },
    {
      title: 'Fiable et confidentiel par défaut',
      text: 'Contrôles d’intégrité, tests et déploiement soigné dès le premier jour, en sachant exactement où vont les données sensibles.',
    },
    {
      title: 'Porter le projet en entier',
      text: 'Des besoins jusqu’au déploiement, y compris l’infrastructure dont le projet a besoin quand elle n’existe pas encore.',
    },
    {
      title: 'Des domaines différents, le même réflexe',
      text: 'Images de relevés astronomiques, données sociales, trafic réseau. À chaque fois, tout a commencé de la même façon : en regardant les données de près.',
    },
    {
      title: 'Expliquer simplement',
      text: 'J’explique les décisions techniques aux ingénieurs, aux managers et aux équipes commerciales, avec les mots qui comptent pour chacun.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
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
