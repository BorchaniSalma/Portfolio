import type { SkillGroupTranslation } from '../../i18n/merge';

/** Keyed by the English group name. Tool names stay as they are. */
export const skillGroupsFr: Record<string, SkillGroupTranslation> = {
  'Machine learning & deep learning': {
    name: 'Machine learning & deep learning',
    items: ['Détection d’anomalies', 'Classification supervisée', 'Évaluation de modèles', 'Analyse statistique', 'PyTorch', 'TensorFlow', 'Scikit-learn'],
    evidence: 'Modèles de sécurité réseau, détection OT en temps réel, recherche en imagerie astronomique.',
  },
  'Generative AI & retrieval': {
    name: 'IA générative & recherche d’information',
    items: ['LLM', 'RAG', 'CRAG', 'Embeddings', 'Recherche hybride', 'LangGraph', 'Prompt engineering', 'Hugging Face', 'Inférence LLM locale'],
    evidence: 'Plateforme privée de connaissance technique, enrichissement du contexte de sécurité, workflows agentiques chez Synapse AI.',
  },
  'Computer vision': {
    name: 'Vision par ordinateur',
    items: ['Apprentissage auto-supervisé', 'Apprentissage semi-supervisé', 'Représentations d’images', 'Classification d’images', 'Détection d’objets', 'CNN'],
    evidence: 'Recherche sur la qualité des expositions à l’Université du Wyoming ; détection d’objets thermiques chez Sagemcom.',
  },
  'Data engineering & databases': {
    name: 'Data engineering & bases de données',
    items: ['Apache Beam', 'Apache Spark', 'Kafka', 'ETL', 'Modélisation de données', 'Qualité des données', 'Traitement incrémental', 'PostgreSQL', 'pgvector', 'Memgraph', 'Elasticsearch', 'ClickHouse', 'MongoDB', 'MySQL'],
    evidence: 'Pipelines temps réel et modèles de graphe chez Synapse AI ; indexation incrémentale avec contrôles d’intégrité chez Sesame IT.',
  },
  'Software engineering, cloud & MLOps': {
    name: 'Génie logiciel, cloud & MLOps',
    items: ['Python', 'SQL', 'Java', 'Bash', 'Git', 'FastAPI', 'API REST', 'Linux', 'Tests unitaires', 'Docker', 'GitLab', 'Jenkins', 'CI/CD', 'MLflow', 'GCP', 'AWS', 'Terraform', 'Runpod'],
    evidence: 'Déploiement testé et conteneurisé du moteur de détection OT ; infrastructure cloud chez Synapse AI.',
  },
  'Security-minded AI': {
    name: 'IA et sécurité',
    items: ['Cybersécurité', 'MITRE ATT&CK', 'Confidentialité', 'Sensibilisation aux injections de prompt', 'Risques modèles & chaîne d’approvisionnement IA'],
    evidence: 'IA appliquée à la sécurité des réseaux d’entreprise et industriels ; inférence privée pour la connaissance interne.',
  },
  'Analysis & visualisation': {
    name: 'Analyse & visualisation',
    evidence: 'Outils pour explorer les données et communiquer les résultats.',
  },
};

export const academicFamiliarityFr = ['C++'];
