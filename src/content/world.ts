/**
 * "Salma's Universe": the explorable star map at /world/.
 * Each planet is a chapter of Salma's story. Its contents are pulled from
 * the other content files (roles, projects, activities) by organisation
 * or planet id, so facts live in one place only.
 */
import type { Locale } from '../i18n/ui';
import type { Planet } from './activities';

export type WorldPlanet = Planet | 'comms';

export interface PlanetDef {
  id: WorldPlanet;
  /** Orbit around the centre (1 = closest) and angle in degrees (0 = right, 90 = down). */
  orbit: 1 | 2 | 3;
  angle: number;
  /** Planet diameter in px (desktop). */
  size: number;
  /** Surface colours: base, light side, ring/glow. */
  colors: [string, string, string];
  ring?: boolean;
  moons?: number;
  /** Roles whose organisation matches go on this planet. */
  orgs?: string[];
  /** Projects whose organisation contains one of these go on this planet. */
  projectOrgs?: string[];
  text: Record<Locale, { name: string; place: string; tagline: string; intro: string }>;
}

export const planets: PlanetDef[] = [
  {
    id: 'origins', orbit: 3, angle: 196, size: 74, colors: ['#c4683c', '#f2b07a', '#f0a77a'], moons: 1,
    orgs: ['Sagemcom'], projectOrgs: ['Sagemcom'],
    text: {
      en: { name: 'Origins', place: 'Tunisia', tagline: 'Where it all started', intro: 'Engineering school at INSAT, my first machine learning internship, and the student communities that taught me to lead.' },
      fr: { name: 'Origines', place: 'Tunisie', tagline: 'Là où tout a commencé', intro: 'L’école d’ingénieurs à l’INSAT, mon premier stage en machine learning, et les communautés étudiantes qui m’ont appris à diriger.' },
    },
  },
  {
    id: 'observatory', orbit: 2, angle: 238, size: 88, colors: ['#3d4f9a', '#9fb2ff', '#a493f5'], ring: true,
    orgs: ['University of Wyoming'], projectOrgs: ['University of Wyoming'],
    text: {
      en: { name: 'The Observatory', place: 'Wyoming, USA', tagline: 'A dream year under the stars', intro: 'A Thomas Jefferson scholar studying astrophysics, and the deep learning research on telescope images that became a paper.' },
      fr: { name: 'L’Observatoire', place: 'Wyoming, États-Unis', tagline: 'Une année de rêve sous les étoiles', intro: 'Boursière Thomas Jefferson en astrophysique, et une recherche en deep learning sur des images de télescope devenue un article.' },
    },
  },
  {
    id: 'stage', orbit: 3, angle: 322, size: 70, colors: ['#9a3b5f', '#f39bb8', '#f39bb8'], moons: 2,
    text: {
      en: { name: 'The Stage', place: 'Beyond the code', tagline: 'Theater, community and leadership', intro: 'The parts of me that don’t fit in a résumé: acting, volunteering, mentoring, and a few fun facts.' },
      fr: { name: 'La Scène', place: 'Au-delà du code', tagline: 'Théâtre, engagement et leadership', intro: 'Ce qui ne tient pas dans un CV : le théâtre, le bénévolat, le mentorat, et quelques anecdotes.' },
    },
  },
  {
    id: 'data', orbit: 1, angle: 348, size: 82, colors: ['#1f7a8c', '#8fe3ef', '#6cd3e0'],
    orgs: ['Synapse AI'], projectOrgs: ['Synapse AI'],
    text: {
      en: { name: 'Data Nebula', place: 'London (remote)', tagline: 'Pipelines that never sleep', intro: 'Data engineering at Synapse AI: streaming pipelines, graphs and the data behind AI agents.' },
      fr: { name: 'Nébuleuse Data', place: 'Londres (à distance)', tagline: 'Des pipelines qui ne dorment jamais', intro: 'Data engineering chez Synapse AI : pipelines en streaming, graphes et les données derrière les agents IA.' },
    },
  },
  {
    id: 'cyber', orbit: 2, angle: 66, size: 96, colors: ['#17565c', '#6cc6bb', '#6cc6bb'], ring: true,
    orgs: ['Sesame IT'], projectOrgs: ['Sesame IT'],
    text: {
      en: { name: 'Cyber Station', place: 'Paris, France', tagline: 'AI that defends networks', intro: 'Applied AI for network security at Sesame IT: retrieval systems, local LLMs and machine learning on network traffic.' },
      fr: { name: 'Station Cyber', place: 'Paris, France', tagline: 'Une IA qui défend les réseaux', intro: 'IA appliquée à la sécurité réseau chez Sesame IT : systèmes de recherche, LLM locaux et machine learning sur le trafic réseau.' },
    },
  },
  {
    id: 'lab', orbit: 1, angle: 152, size: 78, colors: ['#6b4fb8', '#c9b8ff', '#a493f5'], moons: 3,
    text: {
      en: { name: 'The Lab', place: 'GitHub', tagline: 'Side projects and certifications', intro: 'What I build to learn: MLOps pipelines, data engineering, GitOps and DevSecOps, plus the certifications along the way.' },
      fr: { name: 'Le Labo', place: 'GitHub', tagline: 'Projets perso et certifications', intro: 'Ce que je construis pour apprendre : pipelines MLOps, data engineering, GitOps et DevSecOps, et les certifications en chemin.' },
    },
  },
  {
    id: 'comms', orbit: 3, angle: 128, size: 50, colors: ['#8a6a2c', '#f2c879', '#f2c879'],
    text: {
      en: { name: 'Comms Tower', place: 'Contact', tagline: 'Send a signal', intro: 'Want to build something together, or just say hi? My frequencies are open.' },
      fr: { name: 'Tour de contrôle', place: 'Contact', tagline: 'Envoyer un signal', intro: 'Envie de construire quelque chose ensemble, ou juste de dire bonjour ? Mes fréquences sont ouvertes.' },
    },
  },
];

/** Personal projects from github.com/BorchaniSalma, described from the repos themselves. */
export interface LabProject {
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  area: 'MLOps' | 'Data Engineering' | 'ML Engineering' | 'Research' | 'DevOps' | 'Security';
  stack: string[];
  year: string;
  repo: string;
}

export const labProjects: LabProject[] = [
  {
    title: { en: 'Model monitoring and re-deployment loop', fr: 'Boucle de suivi et de redéploiement de modèles' },
    summary: {
      en: 'Ingests new data, retrains, detects score drift and re-deploys automatically, with diagnostics and a Flask API, scheduled by cron.',
      fr: 'Ingère de nouvelles données, ré-entraîne, détecte la dérive du score et redéploie automatiquement, avec diagnostics et API Flask, planifié par cron.',
    },
    area: 'MLOps', stack: ['scikit-learn', 'Flask', 'cron', 'pandas'], year: '2023', repo: 'https://github.com/BorchaniSalma/Risk-Assessment-System',
  },
  {
    title: { en: 'Income classifier with CI/CD and FastAPI', fr: 'Classifieur de revenus avec CI/CD et FastAPI' },
    summary: {
      en: 'A model served with FastAPI, tested and linted in GitHub Actions, data versioned with DVC, with a model card and per-slice performance checks.',
      fr: 'Un modèle servi avec FastAPI, testé dans GitHub Actions, données versionnées avec DVC, avec une model card et une analyse des performances par sous-groupe.',
    },
    area: 'MLOps', stack: ['FastAPI', 'GitHub Actions', 'DVC', 'pytest'], year: '2023', repo: 'https://github.com/BorchaniSalma/MLops-Project',
  },
  {
    title: { en: 'Reproducible ML pipeline for rental prices', fr: 'Pipeline ML reproductible pour les prix de location' },
    summary: {
      en: 'An end-to-end MLflow and Hydra pipeline, from cleaning and data tests to training, with Weights & Biases tracking, built to be re-run on new data.',
      fr: 'Un pipeline MLflow et Hydra de bout en bout, du nettoyage et des tests de données à l’entraînement, suivi avec Weights & Biases, conçu pour être relancé sur de nouvelles données.',
    },
    area: 'MLOps', stack: ['MLflow', 'Hydra', 'W&B', 'pytest'], year: '2023', repo: 'https://github.com/BorchaniSalma/build-ml-pipeline-for-short-term-rental-prices',
  },
  {
    title: { en: 'Music genre classification pipeline', fr: 'Pipeline de classification de genres musicaux' },
    summary: {
      en: 'A six-step MLflow pipeline with a statistical drift test on incoming data.',
      fr: 'Un pipeline MLflow en six étapes avec un test statistique de dérive des données.',
    },
    area: 'MLOps', stack: ['MLflow', 'Hydra', 'W&B'], year: '2023', repo: 'https://github.com/BorchaniSalma/genre_classification',
  },
  {
    title: { en: 'Customer churn prediction library', fr: 'Bibliothèque de prédiction du churn' },
    summary: {
      en: 'A notebook refactored into a clean, tested and logged Python package comparing tuned models.',
      fr: 'Un notebook transformé en package Python propre, testé et journalisé, qui compare des modèles optimisés.',
    },
    area: 'ML Engineering', stack: ['scikit-learn', 'pytest', 'pylint'], year: '2023', repo: 'https://github.com/BorchaniSalma/churn-prediction',
  },
  {
    title: { en: 'NYC taxi trips ETL', fr: 'ETL des trajets de taxi new-yorkais' },
    summary: {
      en: 'A containerised Apache Beam pipeline that cleans and aggregates taxi trips by zone and indexes them into Elasticsearch.',
      fr: 'Un pipeline Apache Beam conteneurisé qui nettoie et agrège les trajets par zone et les indexe dans Elasticsearch.',
    },
    area: 'Data Engineering', stack: ['Apache Beam', 'Elasticsearch', 'Docker', 'SQL'], year: '2024', repo: 'https://github.com/BorchaniSalma/Taxi-Trip-Data-Engineering',
  },
  {
    title: { en: 'Image quality model for telescope images', fr: 'Modèle de qualité d’image pour télescopes' },
    summary: {
      en: 'Adapting a self-supervised image quality model to astronomical survey exposures, with an astronomy-specific distortion pipeline.',
      fr: 'Adaptation d’un modèle auto-supervisé de qualité d’image aux expositions de relevés astronomiques, avec un pipeline de distorsions propre à l’astronomie.',
    },
    area: 'Research', stack: ['PyTorch', 'Astropy', 'W&B'], year: '2024', repo: 'https://github.com/BorchaniSalma/train_ARNIQA',
  },
  {
    title: { en: 'Photometric flux validation', fr: 'Validation photométrique du flux' },
    summary: {
      en: 'Star detection and photometry to check that synthetic image distortions stay physically meaningful.',
      fr: 'Détection d’étoiles et photométrie pour vérifier que les distorsions synthétiques restent physiquement réalistes.',
    },
    area: 'Research', stack: ['Astropy', 'photutils', 'PyTorch'], year: '2024', repo: 'https://github.com/BorchaniSalma/Flux',
  },
  {
    title: { en: 'GitOps delivery chain', fr: 'Chaîne de livraison GitOps' },
    summary: {
      en: 'GitHub Actions builds images and updates Kubernetes manifests, Argo CD syncs with self-healing, Terraform for infrastructure, Prometheus and Grafana for monitoring.',
      fr: 'GitHub Actions construit les images et met à jour les manifestes Kubernetes, Argo CD synchronise avec auto-réparation, Terraform pour l’infrastructure, Prometheus et Grafana pour la supervision.',
    },
    area: 'DevOps', stack: ['Argo CD', 'Kubernetes', 'Terraform', 'Prometheus'], year: '2024', repo: 'https://github.com/BorchaniSalma/GitOps-Driven-Python-Application-Deployment',
  },
  {
    title: { en: 'DevSecOps CI/CD pipeline', fr: 'Pipeline CI/CD DevSecOps' },
    summary: {
      en: 'Tests with coverage, SonarCloud analysis, Snyk dependency scanning and Trivy image scanning before any image is published.',
      fr: 'Tests avec couverture, analyse SonarCloud, scan des dépendances Snyk et scan d’images Trivy avant toute publication.',
    },
    area: 'Security', stack: ['GitHub Actions', 'SonarCloud', 'Snyk', 'Trivy'], year: '2024', repo: 'https://github.com/BorchaniSalma/Calculatrice',
  },
];

export const funFactsTitle: Record<Locale, string> = { en: 'Fun facts', fr: 'Anecdotes' };

export const worldUi = {
  en: {
    title: 'Salma’s Universe',
    description: 'Explore Salma Borchani’s universe: every place, project and passion as a planet on a star map.',
    eyebrow: 'Interactive map',
    heading: 'Welcome to my universe',
    intro: 'Each planet is a chapter of my story. Click one to land on it.',
    hint: 'Tip: use the number keys 1–7 to travel, and Esc to take off again.',
    explored: (n: number, total: number) => `${n} / ${total} planets explored`,
    badge: 'Explorer badge unlocked! You’ve visited every planet. 🏅',
    reset: 'Reset',
    close: 'Back to the map',
    next: 'Next planet',
    prev: 'Previous planet',
    classic: 'Prefer a classic view?',
    classicLink: 'See all work',
    roles: 'Missions',
    projects: 'Projects',
    activities: 'Adventures',
    education: 'Studies',
    lab: 'Side projects',
    certifications: 'Certifications',
    viewCase: 'Read the case study',
    viewRepo: 'Code on GitHub',
    paper: 'Read the paper',
    contactCta: 'Send me a message',
    youAreHere: 'You are here',
    visited: 'visited',
    land: (name: string) => `Land on ${name}`,
    photo: 'Photo',
    tennis: 'A tennis ball?',
    comet: 'A mysterious comet',
  },
  fr: {
    title: 'L’univers de Salma',
    description: 'Explorez l’univers de Salma Borchani : chaque lieu, projet et passion est une planète sur une carte des étoiles.',
    eyebrow: 'Carte interactive',
    heading: 'Bienvenue dans mon univers',
    intro: 'Chaque planète est un chapitre de mon histoire. Cliquez sur l’une d’elles pour y atterrir.',
    hint: 'Astuce : les touches 1 à 7 pour voyager, Échap pour redécoller.',
    explored: (n: number, total: number) => `${n} / ${total} planètes explorées`,
    badge: 'Badge « Grand voyage » débloqué ! Toutes les planètes sont visitées. 🏅',
    reset: 'Réinitialiser',
    close: 'Retour à la carte',
    next: 'Planète suivante',
    prev: 'Planète précédente',
    classic: 'Vous préférez une vue classique ?',
    classicLink: 'Voir tous les projets',
    roles: 'Missions',
    projects: 'Projets',
    activities: 'Aventures',
    education: 'Études',
    lab: 'Projets perso',
    certifications: 'Certifications',
    viewCase: 'Lire l’étude de cas',
    viewRepo: 'Code sur GitHub',
    paper: 'Lire l’article',
    contactCta: 'M’envoyer un message',
    youAreHere: 'Vous êtes ici',
    visited: 'visitée',
    land: (name: string) => `Atterrir sur ${name}`,
    photo: 'Photo',
    tennis: 'Une balle de tennis ?',
    comet: 'Une mystérieuse comète',
  },
} as const;
