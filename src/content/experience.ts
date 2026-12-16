import type { Country, Education, Role, Theme } from './types';

/** Professional timeline, newest first (brief §3). */
export const roles: Role[] = [
  {
    organization: 'Sesame IT',
    team: 'Jizo AI',
    role: 'Data Scientist / AI Engineer',
    dates: 'Oct 2025 – present',
    start: '2025-10',
    location: 'Paris, France',
    country: 'France',
    summary:
      'Technical ownership of applied AI and ML projects, from requirements and data exploration to architecture, implementation, evaluation and deployment.',
    highlights: [
      'Enterprise network anomaly detection and threat identification, including MITRE ATT&CK mapping.',
      'A CRAG-based service that enriches heterogeneous security context.',
      'Automated network simulation for model evaluation.',
      'A self-hosted engineering knowledge platform with private inference.',
      'Presenting technical decisions and findings to engineers, management and pre-sales / commercial teams.',
    ],
    projects: [
      'private-ai-engineering-knowledge',
      'ml-enterprise-network-security',
      'network-simulation-ml-validation',
    ],
    theme: 'cyber',
    visibility: 'public',
  },
  {
    organization: 'Sesame IT',
    team: 'Jizo AI',
    role: 'AI Engineering Intern',
    dates: 'Feb – Aug 2025',
    start: '2025-02',
    location: 'Paris, France',
    country: 'France',
    summary:
      'Built a real-time ML engine for industrial operational technology (OT) cybersecurity, combining anomaly detection and supervised classification on network traffic.',
    highlights: [
      'Multiprocessing Python inference pipeline.',
      'Unit tests, Docker, GitLab, Jenkins and CI/CD for pre-production and production deployment.',
    ],
    projects: ['real-time-industrial-cybersecurity'],
    theme: 'cyber',
    visibility: 'public',
  },
  {
    organization: 'Synapse AI',
    role: 'Data Engineer',
    dates: 'Aug 2024 – Jan 2025',
    start: '2024-08',
    location: 'London, UK (remote)',
    country: 'United Kingdom',
    summary:
      'Social intelligence platform helping businesses understand market trends, influencers and relationships.',
    highlights: [
      'Real-time data and embedding pipelines with Apache Beam; data models and influencer scoring.',
      'Relationship graphs with Memgraph.',
      'LLM-based RAG service and agentic workflows with LangGraph.',
      'GCP, Terraform, Runpod and Hugging Face; reduced GPU activation time by 30% through cold-start optimisation.',
    ],
    projects: ['social-intelligence-ai-agents'],
    visibility: 'public',
  },
  {
    organization: 'University of Wyoming',
    team: 'Department of Physics and Astronomy',
    role: 'Deep Learning Research Intern',
    dates: 'Dec 2023 – May 2024',
    start: '2023-12',
    location: 'Laramie, Wyoming, USA',
    country: 'United States',
    summary:
      'Automated quality assessment for large astronomical imaging surveys with self-supervised and semi-supervised learning.',
    highlights: [
      'Python and PyTorch deep learning experiments.',
      'Improved detection accuracy by 15% (relative) and built a distortion classification model reaching 92% accuracy on 10,000 images.',
      'Co-authored a scientific paper on identifying poor-quality exposures.',
    ],
    projects: ['astronomical-image-quality'],
    theme: 'space',
    visibility: 'public',
  },
  {
    organization: 'Sagemcom',
    role: 'Machine Learning Intern',
    dates: 'Jul – Aug 2022',
    start: '2022-07',
    location: 'Tunisia',
    country: 'Tunisia',
    summary: 'CNN-based detection of road objects from thermal images for driver assistance.',
    highlights: [],
    projects: ['thermal-object-detection'],
    visibility: 'public',
  },
];

export const publicRoles = roles.filter((r) => r.visibility === 'public');

/** Education (brief §5). */
export const education: Education[] = [
  {
    institution: 'National Institute of Applied Science and Technology (INSAT)',
    shortName: 'INSAT',
    credential: "Engineering degree in Software Engineering — Bac+5 (master's level)",
    dates: 'Sep 2019 – Jun 2025',
    location: 'Tunis, Tunisia',
    notes: ['Relevant coursework: AI, data mining, MLOps, deep learning, big data, cybersecurity.'],
  },
  {
    institution: 'University of Wyoming',
    shortName: 'UW',
    credential: 'Engineering Exchange Program',
    dates: 'Aug 2023 – May 2024',
    location: 'Wyoming, United States',
    notes: ['Exchange year during the engineering degree, alongside a deep learning research internship.'],
    honours: ['GPA 4.0 / 4.0', "President's Honor Roll"],
  },
];

/**
 * The international journey: four countries, in order.
 * Used by the journey graphic on the homepage and About page.
 */
export const journey: { country: Country; period: string; chapter: string; theme?: Theme }[] = [
  { country: 'Tunisia', period: 'from 2019', chapter: 'Software engineering at INSAT · first computer vision work' },
  { country: 'United States', period: 'from 2023', chapter: 'Exchange year · astronomical imaging research', theme: 'space' },
  { country: 'United Kingdom', period: 'from 2024', chapter: 'Data engineering & LLM workflows (remote)' },
  { country: 'France', period: 'from 2025', chapter: 'Applied AI for cybersecurity in Paris', theme: 'cyber' },
];
