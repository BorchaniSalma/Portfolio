import type { Project } from './types';

/**
 * Case studies.
 *
 * Confidentiality defaults (brief §4, §11):
 * - Employer projects use the approved *generic* summaries only.
 * - Internal project names, internal counts, infrastructure details and
 *   unconfirmed metrics are NOT stored here. Add them only once cleared,
 *   as a Metric with `visibility: 'public'`.
 * - Research results are attributed to the research team.
 */
export const projects: Project[] = [
  {
    slug: 'private-ai-engineering-knowledge',
    title: 'Private AI for Engineering Knowledge',
    summary:
<<<<<<< HEAD
      'A self-hosted retrieval-augmented generation platform for engineering knowledge, built on private inference to keep control over internal data.',
=======
      'A self-hosted retrieval (RAG) platform for searching engineering knowledge, with inference run in-house so internal data stays under our control.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'Generative AI',
    topics: ['RAG', 'Data Engineering', 'AI Infrastructure'],
    kind: 'Professional',
    organization: 'Sesame IT (Jizo AI)',
    dates: '2025 – present',
    start: '2025-10',
    context: 'Current professional project at Sesame IT, Paris.',
    problem:
      'Engineering knowledge is spread across repositories, pull requests, issues, code changes and technical discussions. During an investigation or a technical decision, the relevant context is hard to find.',
    contribution: [
      'Designed and implemented a self-hosted platform to ingest and organise engineering knowledge, with automated synchronisation.',
      'Built the indexing path: LLM-assisted summarisation, deterministic token-aware chunking and incremental embeddings.',
      'Implemented semantic and hybrid retrieval components.',
      'Used private, local inference to keep control over internal data.',
      'Added automated integrity checks, model-version tracking and service recovery mechanisms.',
    ],
    approach: [
      'Ingestion and normalisation of source documents',
      'LLM-assisted summarisation',
      'Token-aware, deterministic segmentation',
      'Incremental embeddings stored in a vector-enabled database',
      'Semantic and hybrid retrieval',
    ],
    insight:
<<<<<<< HEAD
      'Retrieval is only as trustworthy as the index behind it. Deterministic chunking, incremental updates and integrity validation make the system maintainable and its behaviour explainable — and running inference privately keeps confidential knowledge in-house.',
=======
      'An answer can only be trusted if the index behind it can. Deterministic chunking, incremental updates and integrity checks are what keep the system maintainable and its behaviour explainable. Running inference privately keeps confidential knowledge inside the company.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'SQL', 'PostgreSQL', 'pgvector', 'Embeddings', 'Hybrid retrieval', 'Local LLM inference'],
    outcome:
      'Ingestion, indexing, local inference and retrieval components are implemented. Fully evidence-grounded answer generation is still in development.',
    metrics: [],
    status: 'In development',
    confidentiality:
      'Employer project. Internal names, figures, architecture diagrams and infrastructure details are not published.',
    links: [],
    motif: 'retrieval',
    theme: 'cyber',
    featured: true,
    featuredOrder: 1,
    visibility: 'public',
  },
  {
    slug: 'astronomical-image-quality',
    title: 'Deep Learning for Astronomical Image Quality',
    summary:
<<<<<<< HEAD
      'Semi-supervised deep learning to flag poor-quality exposures in large astronomical imaging surveys — research that became a co-authored scientific paper.',
=======
      'Semi-supervised deep learning to catch poor-quality exposures in large astronomical surveys. The method was published in a paper I co-authored.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'Research',
    topics: ['Computer Vision', 'Self-supervised learning'],
    kind: 'Research',
    organization: 'University of Wyoming · Department of Physics and Astronomy',
    dates: 'Dec 2023 – May 2024',
    start: '2023-12',
    context: 'Deep learning research internship, collaborative research with the University of Wyoming team, Laramie, USA.',
    problem:
<<<<<<< HEAD
      'As astronomical imaging surveys grow, manual inspection of every exposure becomes impractical — yet poor-quality exposures can affect downstream scientific analysis.',
=======
      'As astronomical imaging surveys grow, manual inspection of every exposure becomes impractical. But poor-quality exposures can affect downstream scientific analysis.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    contribution: [
      'Contributed to developing and evaluating deep learning approaches for exposure quality assessment.',
      'Worked with self-supervised and semi-supervised learning in Python and PyTorch.',
      'Co-authored the resulting scientific paper.',
    ],
    approach: [
      'The published method combines a self-supervised Vision Transformer (DINOv2) image representation with a k-nearest-neighbour classifier.',
      'A small labelled dataset and analysis of the clustering space separate good exposures from bad ones.',
      'Candidates were verified through visual inspection.',
    ],
    insight:
<<<<<<< HEAD
      'Self-supervised representations make it possible to learn from large volumes of unlabelled images and rely on only a small labelled set — a practical pattern whenever expert labels are scarce.',
=======
      'Expert labels are expensive. A self-supervised model can learn from huge numbers of unlabelled images, and after that a small labelled set is enough. The idea works well beyond astronomy, wherever labels are scarce.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'PyTorch', 'Self-supervised learning', 'Semi-supervised learning', 'Vision Transformers', 'kNN'],
    outcome:
      'The research team identified problematic exposures in new survey imaging, verified by visual inspection, and published the method.',
    metrics: [
      {
        value: '780',
        label: 'problematic exposures identified in new imaging for DECaLS Data Release 11, then verified by visual inspection',
        attribution: 'Research team result, as reported in the published paper',
        visibility: 'public',
      },
      {
        value: '+15%',
        label: 'relative improvement in detection accuracy over the baseline approach',
        attribution: 'My internship result · separate from the paper',
        visibility: 'public',
      },
      {
        value: '92%',
        label: 'accuracy of an image-distortion classification model, evaluated on 10,000 images',
        attribution: 'My internship result · separate from the paper',
        visibility: 'public',
      },
    ],
    status: 'Published',
    links: [{ label: 'Read the paper on arXiv', href: 'https://arxiv.org/abs/2507.12784' }],
    motif: 'survey',
    theme: 'space',
    featured: true,
    featuredOrder: 2,
    visibility: 'public',
  },
  {
    slug: 'network-simulation-ml-validation',
    title: 'Automated Network Simulation & ML Validation',
    summary:
<<<<<<< HEAD
      'When representative test data was missing, I built the environment to create it — enabling controlled, repeatable evaluation of predictive security models.',
=======
      'We didn’t have the test data needed to evaluate our security models properly, so I built an environment that generates it, with controlled and repeatable scenarios.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'ML Engineering',
    topics: ['Model evaluation', 'Simulation', 'Research & Engineering'],
    kind: 'Professional',
    organization: 'Sesame IT (Jizo AI)',
    dates: '2025 – present',
    start: '2025-10',
    context: 'Full-time role at Sesame IT, Paris. Enterprise IT networks.',
    problem:
      'Representative test data was insufficient to rigorously assess predictive cybersecurity models.',
    contribution: [
      'Took the initiative to design an automated network simulation and synthetic test-data generation environment.',
      'Enabled controlled scenarios and repeatable experiments.',
      'Made model evaluation possible without depending solely on available real-world data.',
    ],
    insight:
<<<<<<< HEAD
      'The hardest part of a model is often proving that it works. Rather than tuning algorithms against data that could not answer the question, this work built the conditions needed to answer it.',
=======
      'Proving that a model works is often harder than building it. Tuning algorithms against data that couldn’t answer the question wasn’t going to help, so I built the conditions to answer it.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'Simulation', 'Synthetic data', 'Model evaluation', 'Experimental design'],
    outcome:
      'An automated simulation environment that supports controlled, repeatable evaluation of predictive models.',
    metrics: [],
    status: 'Ongoing',
    confidentiality:
      'Employer project. Scenarios, test infrastructure and results are not published.',
    links: [],
    motif: 'simulation',
    theme: 'cyber',
    featured: true,
    featuredOrder: 3,
    visibility: 'public',
  },
  {
    slug: 'ml-enterprise-network-security',
    title: 'Machine Learning for Enterprise Network Security',
    summary:
<<<<<<< HEAD
      'ML pipelines for network anomaly detection and threat identification, combined with retrieval-based AI to enrich security investigations.',
=======
      'ML pipelines that detect anomalies and threats in enterprise network traffic, plus a retrieval-based service that adds context to security investigations.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'ML Engineering',
    topics: ['Cybersecurity', 'Anomaly detection', 'CRAG'],
    kind: 'Professional',
    organization: 'Sesame IT (Jizo AI)',
    dates: '2025 – present',
    start: '2025-10',
    context: 'Full-time role at Sesame IT, Paris.',
    problem:
      'Identify suspicious behaviour in enterprise network traffic and enrich security investigations with relevant context.',
    contribution: [
      'Designed ML pipelines for traffic analysis, anomaly detection and threat identification.',
      'Included MITRE ATT&CK mapping in threat identification.',
      'Developed a CRAG-based (retrieval-augmented generation) service that consolidates and enriches heterogeneous network security context.',
    ],
    insight:
<<<<<<< HEAD
      'Predictive models flag what looks unusual; retrieval-based AI helps explain it. Combining both turns raw alerts into context an analyst can act on.',
=======
      'A model can tell you that something looks unusual. It usually can’t tell you why. Pairing detection with retrieval gives an analyst context they can act on.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'Machine learning', 'Anomaly detection', 'Classification', 'RAG / CRAG', 'MITRE ATT&CK'],
    outcome: 'Implemented ML and context-enrichment components.',
    metrics: [],
    status: 'Ongoing',
    confidentiality:
      'Employer project. Features, rules, techniques and client data are not published.',
    links: [],
    motif: 'signal',
    theme: 'cyber',
    featured: false,
    visibility: 'public',
  },
  {
    slug: 'social-intelligence-ai-agents',
    title: 'Social Intelligence, Real-Time Data & AI Agents',
    summary:
      'Real-time data and embedding pipelines, relationship graphs and LLM-based agentic workflows for a social intelligence platform.',
    category: 'Data Engineering',
    topics: ['Generative AI', 'Graph data', 'Cloud'],
    kind: 'Professional',
    organization: 'Synapse AI · London (remote)',
    dates: 'Aug 2024 – Jan 2025',
    start: '2024-08',
    context:
      'Data Engineer at Synapse AI, a social intelligence platform helping businesses understand market trends, influencers and relationships.',
    problem: 'Turn social data into structured insights about influencers, relationships and trends.',
    contribution: [
      'Built real-time data and embedding pipelines with Apache Beam.',
      'Designed data models and influencer scoring.',
      'Represented relationships as graphs in Memgraph.',
      'Developed an LLM-based RAG service and agentic workflows with LangGraph.',
      'Contributed to cloud infrastructure and inference optimisation, working with GCP, Terraform, Runpod and Hugging Face.',
    ],
    insight:
<<<<<<< HEAD
      'Graphs capture what tables miss: who is connected to whom. Pairing streaming pipelines with graph data and LLM workflows connects raw activity to questions a business actually asks.',
=======
      'Some questions are about connections rather than rows: who influences whom, and how that changes over time. Streaming the data into a graph and putting LLM workflows on top is what made those questions answerable.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'Apache Beam', 'Memgraph', 'LangGraph', 'LLMs', 'GCP', 'Terraform', 'Runpod', 'Hugging Face'],
    outcome: 'Delivered pipelines, graph models and RAG / agentic components, and reduced GPU activation time through cold-start optimisation.',
    metrics: [
      {
        value: '30%',
        label: 'reduction in GPU activation time through cold-start optimisation',
        attribution: 'Reported result, Synapse AI · not an overall latency or cost figure',
        visibility: 'public',
      },
    ],
    status: 'Completed',
    links: [],
    motif: 'graph',
    featured: false,
    visibility: 'public',
  },
  {
    slug: 'real-time-industrial-cybersecurity',
    title: 'Real-Time AI for Industrial Cybersecurity',
    summary:
<<<<<<< HEAD
      'A real-time ML engine for operational technology (OT) networks, combining anomaly detection and supervised classification — tested, containerised and deployed.',
=======
      'A real-time ML engine for industrial (OT) networks that combines anomaly detection with supervised classification. It was tested, containerised and deployed.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'ML Engineering',
    topics: ['Streaming inference', 'MLOps', 'Cybersecurity'],
    kind: 'Internship',
    organization: 'Sesame IT (Jizo AI)',
    dates: 'Feb – Aug 2025',
    start: '2025-02',
    context: 'AI engineering internship at Sesame IT, Paris.',
    problem:
      'Analyse industrial network traffic in real time to identify suspicious behaviour and threats in operational technology environments.',
    contribution: [
      'Combined anomaly detection and supervised classification on network traffic.',
      'Developed a multiprocessing Python inference pipeline.',
      'Implemented unit tests, containerisation and CI/CD deployment workflows.',
    ],
    insight:
<<<<<<< HEAD
      'A model is only useful in production if the pipeline around it is: parallel processing, tests and automated deployment were as much part of the work as the models.',
=======
      'A model only helps in production if the pipeline around it holds up. Parallel processing, tests and automated deployment were as much part of the job as the models.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'Supervised ML', 'Anomaly detection', 'Multiprocessing', 'Docker', 'GitLab', 'Jenkins', 'CI/CD'],
    outcome: 'Deployed to pre-production and production environments.',
    metrics: [],
    status: 'Completed',
    confidentiality: 'Employer project. Performance figures and system details are not published.',
    links: [],
    motif: 'stream',
    theme: 'cyber',
    featured: false,
    visibility: 'public',
  },
  {
    slug: 'thermal-object-detection',
    title: 'Thermal Image Object Detection',
    summary:
<<<<<<< HEAD
      'A CNN-based model for detecting road objects in thermal images, in a driver-assistance context — an early foundation in computer vision.',
=======
      'A CNN that detects road objects in thermal images, for driver assistance. My first computer vision project.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    category: 'Computer Vision',
    topics: ['Deep learning', 'Object detection'],
    kind: 'Internship',
    organization: 'Sagemcom · Tunisia',
    dates: 'Jul – Aug 2022',
    start: '2022-07',
    context: 'Two-month machine learning internship at Sagemcom, Tunisia.',
    problem: 'Detect road objects from thermal imagery in a driver-assistance context.',
    contribution: ['Developed a CNN-based object detection model on thermal images.'],
    insight:
<<<<<<< HEAD
      'An early foundation in computer vision that later carried into astronomical imaging research.',
=======
      'This is where I started with computer vision, and it carried straight into the image work I did later in Wyoming.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    stack: ['Python', 'CNNs', 'Object detection', 'Computer Vision'],
    outcome: 'A working CNN-based detection model delivered within the internship.',
    metrics: [],
    status: 'Completed',
    links: [],
    motif: 'thermal',
    featured: false,
    visibility: 'public',
  },
];

const isPublic = (p: Project) => p.visibility === 'public';

export const publicProjects = projects.filter(isPublic).map((p) => ({
  ...p,
  metrics: p.metrics.filter((m) => m.visibility === 'public'),
}));

export const featuredProjects = publicProjects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const projectBySlug = (slug: string) => publicProjects.find((p) => p.slug === slug);

export const categoryOrder = ['Generative AI', 'ML Engineering', 'Research', 'Data Engineering', 'Computer Vision'] as const;
