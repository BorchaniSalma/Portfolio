import type { EducationTranslation, JourneyTranslation, RoleTranslation } from '../../i18n/merge';

/** French translations of roles, keyed by the role's `start` (YYYY-MM). */
export const rolesFr: Record<string, RoleTranslation> = {
  '2025-10': {
    role: 'Data Scientist / Ingénieure IA',
    dates: 'oct. 2025 – aujourd’hui',
    summary:
      'Responsabilité technique de projets d’IA et de ML appliqués, des besoins et de l’exploration des données jusqu’à l’architecture, l’implémentation, l’évaluation et le déploiement.',
    highlights: [
      'Détection d’anomalies et identification des menaces sur des réseaux d’entreprise, avec mapping MITRE ATT&CK.',
      'Un service fondé sur CRAG qui enrichit un contexte de sécurité hétérogène.',
      'Simulation réseau automatisée pour l’évaluation de modèles.',
      'Une plateforme de connaissance technique auto-hébergée avec inférence privée.',
      'Présentation des choix techniques et des résultats aux ingénieurs, au management et aux équipes avant-vente / commerciales.',
    ],
  },
  '2025-02': {
    role: 'Stagiaire en ingénierie IA',
    dates: 'févr. – août 2025',
    summary:
      'Construction d’un moteur ML temps réel pour la cybersécurité des technologies opérationnelles (OT) industrielles, combinant détection d’anomalies et classification supervisée sur le trafic réseau.',
    highlights: [
      'Pipeline d’inférence Python en multiprocessing.',
      'Tests unitaires, Docker, GitLab, Jenkins et CI/CD pour le déploiement en pré-production et en production.',
    ],
  },
  '2024-08': {
    role: 'Data Engineer',
    dates: 'août 2024 – janv. 2025',
    location: 'Londres, Royaume-Uni (à distance)',
    summary:
      'Plateforme de social intelligence aidant les entreprises à comprendre les tendances de marché, les influenceurs et leurs relations.',
    highlights: [
      'Pipelines de données et d’embeddings en temps réel avec Apache Beam ; modèles de données et scoring des influenceurs.',
      'Graphes de relations avec Memgraph.',
      'Service RAG à base de LLM et workflows agentiques avec LangGraph.',
      'GCP, Terraform, Runpod et Hugging Face ; réduction de 30 % du temps d’activation GPU grâce à l’optimisation du démarrage à froid.',
    ],
  },
  '2023-12': {
    team: 'Département de physique et d’astronomie',
    organization: 'Université du Wyoming',
    role: 'Stagiaire de recherche en deep learning',
    dates: 'déc. 2023 – mai 2024',
    location: 'Laramie, Wyoming, États-Unis',
    summary:
      'Évaluation automatisée de la qualité pour de grands relevés d’imagerie astronomique, par apprentissage auto-supervisé et semi-supervisé.',
    highlights: [
      'Expériences de deep learning en Python et PyTorch.',
      'Amélioration relative de 15 % de la précision de détection, et modèle de classification des distorsions atteignant 92 % de précision sur 10 000 images.',
      'Co-autrice d’un article scientifique sur l’identification des expositions de mauvaise qualité.',
    ],
  },
  '2022-07': {
    role: 'Stagiaire en machine learning',
    dates: 'juil. – août 2022',
    location: 'Tunisie',
    summary: 'Détection d’objets routiers sur images thermiques à base de CNN, pour l’aide à la conduite.',
  },
};

/** Keyed by `shortName`. */
export const educationFr: Record<string, EducationTranslation> = {
  INSAT: {
    institution: 'Institut National des Sciences Appliquées et de Technologie (INSAT)',
    credential: 'Diplôme d’ingénieur en génie logiciel — Bac+5',
    dates: 'sept. 2019 – juin 2025',
    location: 'Tunis, Tunisie',
    notes: ['Enseignements suivis : IA, data mining, MLOps, deep learning, big data, cybersécurité.'],
  },
  UW: {
    institution: 'Université du Wyoming',
    credential: 'Programme d’échange en ingénierie',
    dates: 'août 2023 – mai 2024',
    location: 'Wyoming, États-Unis',
    notes: ['Année d’échange pendant le cycle ingénieur, en parallèle d’un stage de recherche en deep learning.'],
    honours: ['GPA 4.0 / 4.0', "President's Honor Roll"],
  },
};

/** Keyed by country (English name). */
export const journeyFr: Record<string, JourneyTranslation> = {
  Tunisia: { label: 'Tunisie', period: 'dès 2019', chapter: 'Génie logiciel à l’INSAT · premiers travaux en vision par ordinateur' },
  'United States': { label: 'États-Unis', period: 'dès 2023', chapter: 'Année d’échange · recherche en imagerie astronomique' },
  'United Kingdom': { label: 'Royaume-Uni', period: 'dès 2024', chapter: 'Data engineering & workflows LLM (à distance)' },
  France: { label: 'France', period: 'dès 2025', chapter: 'IA appliquée à la cybersécurité à Paris' },
};
