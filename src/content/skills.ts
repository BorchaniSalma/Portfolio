import type { SkillGroup } from './types';

/**
 * Curated skill groups, each tied to evidence (brief §6).
 * No percentage bars. Only skills confirmed in the brief.
 * Employer-specific infrastructure (brief: "Local AI infrastructure") is
 * held back until cleared — add it as a new group with visibility 'public'.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Machine learning & deep learning',
    items: ['Anomaly detection', 'Supervised classification', 'Model evaluation', 'Statistical analysis', 'PyTorch', 'TensorFlow', 'Scikit-learn'],
    evidence: 'Network security models, real-time OT detection, astronomical imaging research.',
    projects: ['ml-enterprise-network-security', 'real-time-industrial-cybersecurity', 'network-simulation-ml-validation'],
    visibility: 'public',
  },
  {
    name: 'Generative AI & retrieval',
    items: ['LLMs', 'RAG', 'CRAG', 'Embeddings', 'Hybrid retrieval', 'LangGraph', 'Prompt engineering', 'Hugging Face', 'Local LLM inference'],
    evidence: 'Private engineering-knowledge platform, security-context enrichment, agentic workflows at Synapse AI.',
    projects: ['private-ai-engineering-knowledge', 'ml-enterprise-network-security', 'social-intelligence-ai-agents'],
    visibility: 'public',
  },
  {
    name: 'Computer vision',
    items: ['Self-supervised learning', 'Semi-supervised learning', 'Image representations', 'Image classification', 'Object detection', 'CNNs'],
    evidence: 'Exposure-quality research at the University of Wyoming; thermal object detection at Sagemcom.',
    projects: ['astronomical-image-quality', 'thermal-object-detection'],
    visibility: 'public',
  },
  {
    name: 'Data engineering & databases',
    items: ['Apache Beam', 'Apache Spark', 'Kafka', 'ETL', 'Data modelling', 'Data quality', 'Incremental processing', 'PostgreSQL', 'pgvector', 'Memgraph', 'Elasticsearch', 'ClickHouse', 'MongoDB', 'MySQL'],
    evidence: 'Real-time pipelines and graph models at Synapse AI; incremental indexing with integrity checks at Sesame IT.',
    projects: ['social-intelligence-ai-agents', 'private-ai-engineering-knowledge'],
    visibility: 'public',
  },
  {
    name: 'Software engineering, cloud & MLOps',
    items: ['Python', 'SQL', 'Java', 'Bash', 'Git', 'FastAPI', 'REST APIs', 'Linux', 'Unit testing', 'Docker', 'GitLab', 'Jenkins', 'CI/CD', 'MLflow', 'GCP', 'AWS', 'Terraform', 'Runpod'],
    evidence: 'Tested, containerised deployment of the OT detection engine; cloud infrastructure at Synapse AI.',
    projects: ['real-time-industrial-cybersecurity', 'social-intelligence-ai-agents'],
    visibility: 'public',
  },
  {
    name: 'Security-minded AI',
    items: ['Cybersecurity', 'MITRE ATT&CK', 'Confidentiality', 'Prompt-injection awareness', 'Model & AI supply-chain risk'],
    evidence: 'Applied AI for enterprise and industrial network security; private inference for internal knowledge.',
    projects: ['ml-enterprise-network-security', 'private-ai-engineering-knowledge'],
    visibility: 'public',
  },
  {
    name: 'Analysis & visualisation',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Grafana', 'Tableau'],
    evidence: 'Tools for exploring data and communicating results.',
    projects: [],
    visibility: 'public',
  },
];

export const publicSkillGroups = skillGroups.filter((g) => g.visibility === 'public');

/** Shown discreetly on the About page. */
export const academicFamiliarity = ['C++'];
