/**
 * Interface strings (navigation, headings, labels) in each language.
 * Facts and long-form copy live in src/content (English) and
 * src/content/fr (French translations).
 */
export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

const en = {
  langName: 'English',
  htmlLang: 'en',
  ogLocale: 'en_GB',
  switchTo: 'Français',
  switchToLabel: 'Lire cette page en français',
  skip: 'Skip to content',
  homeLabel: 'home',
  menu: 'Menu',
  mainNav: 'Main',
  footerNav: 'Footer',
  newTab: '(opens in a new tab)',
  nav: { world: 'Universe', work: 'Work', research: 'Research', about: 'About', contact: 'Contact' },
  legal: 'Illustrations are original, abstract and generated for this site.',

  categories: {
    'Generative AI': 'Generative AI',
    'ML Engineering': 'ML Engineering',
    Research: 'Research',
    'Data Engineering': 'Data Engineering',
    'Computer Vision': 'Computer Vision',
  } as Record<string, string>,
  kinds: { Professional: 'Professional', Research: 'Research', Internship: 'Internship' } as Record<string, string>,
  themes: { cyber: 'Cybersecurity', space: 'Astrophysics' },

  home: {
    exploreWork: 'Explore my work',
    diveIn: 'Dive into my world',
    classicRoute: 'or take the classic route',
    getInTouch: 'Get in touch',
    artCaption: 'scattered signal → reliable structure',
    approachEyebrow: 'Approach',
    approachTitle: 'How I approach a new problem.',
    method: [
      { k: 'Understand', t: 'the problem, the data and what actually matters' },
      { k: 'Design', t: 'an architecture that fits the constraints' },
      { k: 'Validate', t: 'with experiments and the test conditions it needs' },
      { k: 'Deploy', t: 'with tests, automation and integrity checks' },
    ],
    methodLabel: 'How I work',
    moreAbout: 'More about me',
    workEyebrow: 'Selected work',
    workTitle: 'Three projects I’d show you first.',
    workIntro:
      'A private retrieval platform for engineering knowledge, a research method that became a paper, and a test environment I built because the data we needed didn’t exist.',
    allCaseStudies: (n: number) => `All ${n} case studies`,
    researchEyebrow: 'Research',
    researchTitle: 'A paper from my year in Wyoming.',
    researchIntro:
      'My research internship in the Department of Physics and Astronomy at the University of Wyoming led to a co-authored paper on finding poor-quality exposures with semi-supervised learning.',
    journeyEyebrow: 'Journey',
    journeyTitle: 'Where I’ve worked, and what each place taught me to build.',
    journeyIntro:
      'Tunisia for my degree, the United States for research, a UK company (remotely) for data engineering, and France for applied AI in cybersecurity.',
    experience: 'Experience',
    fullExperience: 'Full experience, education and skills',
  },

  card: { technologies: 'Technologies', readCase: 'Read case study' },

  work: {
    title: 'Work',
    description:
      'Case studies in generative AI, ML engineering, scientific research, data engineering and computer vision by Salma Borchani.',
    eyebrow: 'Work',
    h1: 'Case studies',
    intro:
      'Professional, research and internship projects. Each one covers the problem, what I did, how I did it and what came of it. Employer projects are described only as far as I’m allowed to share.',
    categoriesLabel: 'Project categories',
  },

  cs: {
    facts: { context: 'Context', organisation: 'Organisation', when: 'When', status: 'Status' },
    summaryLabel: 'Project summary',
    stack: 'Stack & concepts',
    topics: 'Topics',
    links: 'Links',
    problem: 'The problem',
    contribution: 'My contribution',
    approach: 'Approach',
    outcome: 'Outcome',
    insight: 'What I took from it',
    more: 'More case studies',
    prev: '← Previous',
    next: 'Next →',
  },

  paper: { read: 'Read paper', readSr: 'on arXiv (opens in a new tab)', method: 'Method.' },

  research: {
    title: 'Research',
    description:
      'Research and publications by Salma Borchani, including a co-authored paper on identifying bad exposures in large astronomical imaging surveys with semi-supervised learning.',
    eyebrow: 'Research',
    h1: 'Research & publications',
    intro:
      'My research experience comes from a deep learning internship in the Department of Physics and Astronomy at the University of Wyoming, where I worked on image quality in large astronomical surveys.',
    publications: 'Publications',
    fine: 'The 780-exposures figure is a result of the research team as reported in the paper; it is not an individual result. Full author list and publication details are available on arXiv.',
    readCase: 'Read the research case study',
    practiceEyebrow: 'In practice',
    practiceTitle: 'Research habits I kept.',
    practiceIntro: 'Some habits from research came straight with me into industry: question the assumptions, test properly, then build.',
    practices: [
      {
        t: 'Reading the literature',
        d: 'Starting from published methods, such as self-supervised representations or semi-supervised classification, and understanding their assumptions before applying them.',
      },
      {
        t: 'Designing experiments',
        d: 'Setting up evaluations that can actually answer the question, including building synthetic test environments when real data is not enough.',
      },
      { t: 'Translating into engineering', d: 'Turning findings into pipelines and services that can be tested, deployed and maintained.' },
    ],
  },

  about: {
    title: 'About',
    description:
      'About Salma Borchani: background, experience, education, skills and values of an AI engineer and data scientist based in Paris.',
    eyebrow: 'About',
    h1: 'I like knowing why something works before I build on it.',
    story: 'My story',
    journey: 'Journey',
    experienceEyebrow: 'Experience',
    experienceTitle: 'Professional experience',
    educationEyebrow: 'Education',
    educationTitle: 'Education',
    honours: 'Honours',
    skillsEyebrow: 'Skills',
    skillsTitle: 'Skills, shown where they were used.',
    skillsIntro: 'Grouped by area, with the projects where I used them. I’d rather show you the work than rate myself in percentages.',
    see: 'See: ',
    languages: 'Languages',
    academic: 'Academic familiarity',
    valuesEyebrow: 'Values & direction',
    valuesTitle: 'How I like to work.',
  },

  timeline: { related: 'Related case studies: ' },
  journey: { label: 'International journey, in order' },

  contact: {
    eyebrow: 'Contact',
    title: 'Working on something in applied AI? I’d like to hear about it.',
    intro:
      'I’m glad to hear from engineering teams, researchers and recruiters working on applied AI, machine learning or data-heavy systems. Email or LinkedIn both work.',
    based: (loc: string) => `Based in ${loc}.`,
    email: 'Email',
  },
};

export type UI = typeof en;

const fr: UI = {
  langName: 'Français',
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  switchTo: 'English',
  switchToLabel: 'Read this page in English',
  skip: 'Aller au contenu',
  homeLabel: 'accueil',
  menu: 'Menu',
  mainNav: 'Navigation principale',
  footerNav: 'Pied de page',
  newTab: '(s’ouvre dans un nouvel onglet)',
  nav: { world: 'Univers', work: 'Projets', research: 'Recherche', about: 'À propos', contact: 'Contact' },
  legal: 'Les illustrations sont originales, abstraites et générées pour ce site.',

  categories: {
    'Generative AI': 'IA générative',
    'ML Engineering': 'Ingénierie ML',
    Research: 'Recherche',
    'Data Engineering': 'Data engineering',
    'Computer Vision': 'Vision par ordinateur',
  },
  kinds: { Professional: 'Professionnel', Research: 'Recherche', Internship: 'Stage' },
  themes: { cyber: 'Cybersécurité', space: 'Astrophysique' },

  home: {
    exploreWork: 'Découvrir mes projets',
    diveIn: 'Plonger dans mon univers',
    classicRoute: 'ou prendre la route classique',
    getInTouch: 'Me contacter',
    artCaption: 'signal dispersé → structure fiable',
    approachEyebrow: 'Approche',
    approachTitle: 'Comment j’aborde un nouveau problème.',
    method: [
      { k: 'Comprendre', t: 'le problème, les données et ce qui compte vraiment' },
      { k: 'Concevoir', t: 'une architecture adaptée aux contraintes' },
      { k: 'Valider', t: 'par l’expérimentation et les conditions de test nécessaires' },
      { k: 'Déployer', t: 'avec des tests, de l’automatisation et des contrôles d’intégrité' },
    ],
    methodLabel: 'Ma façon de travailler',
    moreAbout: 'En savoir plus sur moi',
    workEyebrow: 'Projets choisis',
    workTitle: 'Les trois projets que je vous montrerais en premier.',
    workIntro:
      'Une plateforme privée de recherche d’information pour la connaissance technique, une méthode de recherche devenue un article, et un environnement de test que j’ai construit parce que les données dont nous avions besoin n’existaient pas.',
    allCaseStudies: (n: number) => `Les ${n} études de cas`,
    researchEyebrow: 'Recherche',
    researchTitle: 'Un article issu de mon année dans le Wyoming.',
    researchIntro:
      'Mon stage de recherche au département de physique et d’astronomie de l’Université du Wyoming a donné lieu à un article co-écrit sur la détection d’expositions de mauvaise qualité par apprentissage semi-supervisé.',
    journeyEyebrow: 'Parcours',
    journeyTitle: 'Où j’ai travaillé, et ce que chaque endroit m’a appris à construire.',
    journeyIntro:
      'La Tunisie pour mes études, les États-Unis pour la recherche, une entreprise britannique (à distance) pour le data engineering, et la France pour l’IA appliquée à la cybersécurité.',
    experience: 'Expérience',
    fullExperience: 'Expérience, formation et compétences',
  },

  card: { technologies: 'Technologies', readCase: 'Lire l’étude de cas' },

  work: {
    title: 'Projets',
    description:
      'Études de cas de Salma Borchani en IA générative, ingénierie ML, recherche scientifique, data engineering et vision par ordinateur.',
    eyebrow: 'Projets',
    h1: 'Études de cas',
    intro:
      'Projets professionnels, de recherche et de stage. Pour chacun : le problème, ce que j’ai fait, comment, et ce qui en est sorti. Les projets d’entreprise sont décrits dans la limite de ce que je peux partager.',
    categoriesLabel: 'Catégories de projets',
  },

  cs: {
    facts: { context: 'Contexte', organisation: 'Organisation', when: 'Période', status: 'Statut' },
    summaryLabel: 'Résumé du projet',
    stack: 'Technologies & concepts',
    topics: 'Thèmes',
    links: 'Liens',
    problem: 'Le problème',
    contribution: 'Ma contribution',
    approach: 'Approche',
    outcome: 'Résultat',
    insight: 'Ce que j’en retiens',
    more: 'Autres études de cas',
    prev: '← Précédent',
    next: 'Suivant →',
  },

  paper: { read: 'Lire l’article', readSr: 'sur arXiv (s’ouvre dans un nouvel onglet)', method: 'Méthode.' },

  research: {
    title: 'Recherche',
    description:
      'Recherche et publications de Salma Borchani, dont un article co-écrit sur l’identification d’expositions défectueuses dans les grands relevés d’imagerie astronomique par apprentissage semi-supervisé.',
    eyebrow: 'Recherche',
    h1: 'Recherche & publications',
    intro:
      'Mon expérience de recherche vient d’un stage en deep learning au département de physique et d’astronomie de l’Université du Wyoming, où j’ai travaillé sur la qualité des images dans les grands relevés astronomiques.',
    publications: 'Publications',
    fine: 'Le chiffre de 780 expositions est un résultat de l’équipe de recherche tel que rapporté dans l’article ; ce n’est pas un résultat individuel. La liste complète des auteurs et les détails de publication sont disponibles sur arXiv.',
    readCase: 'Lire l’étude de cas de recherche',
    practiceEyebrow: 'En pratique',
    practiceTitle: 'Les réflexes de recherche que j’ai gardés.',
    practiceIntro: 'Certains réflexes de recherche m’ont suivie en entreprise : questionner les hypothèses, tester correctement, puis construire.',
    practices: [
      {
        t: 'Lire la littérature',
        d: 'Partir de méthodes publiées, comme les représentations auto-supervisées ou la classification semi-supervisée, et comprendre leurs hypothèses avant de les appliquer.',
      },
      {
        t: 'Concevoir des expériences',
        d: 'Mettre en place des évaluations capables de répondre réellement à la question, y compris des environnements de test synthétiques quand les données réelles ne suffisent pas.',
      },
      { t: 'Passer à l’ingénierie', d: 'Transformer les résultats en pipelines et en services testables, déployables et maintenables.' },
    ],
  },

  about: {
    title: 'À propos',
    description:
      'À propos de Salma Borchani : parcours, expérience, formation, compétences et valeurs d’une ingénieure IA et data scientist basée à Paris.',
    eyebrow: 'À propos',
    h1: 'J’aime savoir pourquoi quelque chose fonctionne avant de construire dessus.',
    story: 'Mon histoire',
    journey: 'Parcours',
    experienceEyebrow: 'Expérience',
    experienceTitle: 'Expérience professionnelle',
    educationEyebrow: 'Formation',
    educationTitle: 'Formation',
    honours: 'Distinctions',
    skillsEyebrow: 'Compétences',
    skillsTitle: 'Des compétences, là où elles ont servi.',
    skillsIntro:
      'Regroupées par domaine, avec les projets où je les ai utilisées. Je préfère vous montrer le travail plutôt que de me noter en pourcentages.',
    see: 'Voir : ',
    languages: 'Langues',
    academic: 'Notions académiques',
    valuesEyebrow: 'Valeurs & cap',
    valuesTitle: 'Ma façon de travailler.',
  },

  timeline: { related: 'Études de cas liées : ' },
  journey: { label: 'Parcours international, dans l’ordre' },

  contact: {
    eyebrow: 'Contact',
    title: 'Vous travaillez sur un projet d’IA appliquée ? J’aimerais en entendre parler.',
    intro:
      'Je serai ravie d’échanger avec des équipes techniques, des chercheurs et des recruteurs qui travaillent sur l’IA appliquée, le machine learning ou des systèmes riches en données. E-mail ou LinkedIn, comme vous préférez.',
    based: (loc: string) => `Basée à ${loc}.`,
    email: 'E-mail',
  },
};

export const ui: Record<Locale, UI> = { en, fr };
