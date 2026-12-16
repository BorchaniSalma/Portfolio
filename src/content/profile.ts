/**
 * Identity, positioning and site-wide settings.
 * Edit the text here; components read from this file.
 */

export const profile = {
  name: 'Salma Borchani',
  firstName: 'Salma',
  monogram: 'SB',
  title: 'AI Engineer & Data Scientist',
  altTitle: 'Applied AI Engineer — Research, Machine Learning & Generative AI',
  location: 'Paris, France',
  currentRole: 'AI Engineer at Sesame IT (Jizo AI)',

  /** Hero copy (brief §2, "recommended"). */
  hero: {
    greeting: "Hi, I'm Salma Borchani.",
    statement:
      'I turn complex problems into reliable AI systems, bringing together scientific curiosity, mathematical thinking and software engineering.',
    detail:
      'I work across machine learning, generative AI and data engineering — from understanding the problem and designing an architecture to validating and deploying the solution.',
  },

  tagline: 'Curiosity drives my research. Engineering turns it into impact.',

  /** Meta description used for SEO and social previews. */
  description:
    'Salma Borchani is an AI engineer and data scientist in Paris, working across machine learning, generative AI, data engineering and scientific research.',

  /** About copy, first person (brief §2). One string per paragraph. */
  about: [
    "I'm an AI engineer and data scientist based in Paris, with a background in software engineering and applied deep learning research. I've always enjoyed mathematics and the process of breaking down complex problems: understanding what matters, questioning assumptions, exploring different approaches and testing whether a solution actually works.",
    "My journey has taken me from scientific imaging research in the United States to data engineering for a UK-based company and applied AI in cybersecurity in France. Along the way, I've worked on everything from image classification and anomaly detection to real-time data pipelines, retrieval-augmented generation and local language model inference.",
    'What motivates me most is the opportunity to take ownership of a problem and turn an idea into something useful. I enjoy both the technical depth of building systems and the challenge of explaining complex ideas to people with different backgrounds. I want to keep growing as an engineer while developing a broader understanding of how technology, products and business decisions connect.',
  ],

  /** Values section (brief §7). */
  valuesIntro:
    "I care about understanding the why behind a problem, not just implementing the how. I enjoy designing experiments, building systems that can be trusted, and sharing what I learn along the way. Over time, I hope to grow into a technical reference who can guide ambitious AI projects while staying close to engineering.",
  values: [
    {
      title: 'Curiosity before tools',
      text: 'Understand the problem, the data and the constraints first; choose the technology second.',
    },
    {
      title: 'Evidence before assumptions',
      text: 'Design experiments, build the test conditions that are missing, and check whether a solution actually works.',
    },
    {
      title: 'Reliability and privacy by design',
      text: 'Integrity checks, tests and deployment discipline from the start — and control over where sensitive data goes.',
    },
    {
      title: 'Ownership and initiative',
      text: 'Take a problem from requirements to deployment, and build the enabling infrastructure when it does not exist yet.',
    },
    {
      title: 'Learning across disciplines',
      text: 'Astronomical imaging, social data and network security: different domains, the same discipline of understanding the data first.',
    },
    {
      title: 'Clear communication',
      text: 'Explain technical decisions to engineers, management and commercial teams in terms that matter to each.',
    },
  ],

  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent, professional' },
    { name: 'French', level: 'Professional' },
  ],

  links: {
    linkedin: 'https://www.linkedin.com/in/salma-borcheni/',
    github: 'https://github.com/BorchaniSalma',
  },

  /**
   * Public email. The brief asks for confirmation before publishing it,
   * so it stays hidden until `publishEmail` is set to true.
   */
  email: 'sborcheni@gmail.com',
  publishEmail: true,

  /**
   * "Open to opportunities" note. Off by default (brief §2): confirm before
   * enabling while employed. The text is shown in the contact section only.
   */
  availability: {
    enabled: true,
    text: 'Open to conversations about new AI engineering opportunities.',
  },

  /**
   * Résumé download. The button only appears when `enabled` is true AND the
   * file exists in /public (checked at build time). Put the approved PDF at
   * public/resume/Salma_Borchani_Resume_EN.pdf.
   */
  resume: {
    enabled: true,
    path: '/resume/Salma_Borchani_Resume_EN.pdf',
    label: 'Download résumé',
  },

  /**
   * Portrait. Only a real, approved photo — never a generated image.
   * Put it in /public/images and set the path; leave null to use the monogram.
   */
  // Photo supplied by Salma. Files live in public/images/ (JPG fallback + WebP).
  portrait: {
    src: '/images/salma-borchani.jpg',
    webp: '/images/salma-borchani.webp',
    small: '/images/salma-borchani-160.jpg',
    smallWebp: '/images/salma-borchani-160.webp',
    alt: 'Portrait of Salma Borchani',
  } as null | { src: string; webp: string; small: string; smallWebp: string; alt: string },
};

export type Profile = typeof profile;
