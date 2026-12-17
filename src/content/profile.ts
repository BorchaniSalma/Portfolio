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
<<<<<<< HEAD
      'I turn complex problems into reliable AI systems, bringing together scientific curiosity, mathematical thinking and software engineering.',
    detail:
      'I work across machine learning, generative AI and data engineering — from understanding the problem and designing an architecture to validating and deploying the solution.',
  },

  tagline: 'Curiosity drives my research. Engineering turns it into impact.',
=======
      'I build machine learning and AI systems, and I like to understand a problem properly before I write code for it.',
    detail:
      'Right now that means applied AI for network security at Sesame IT in Paris. Before that, I built data pipelines for a London-based company and did deep learning research on astronomical survey images in Wyoming.',
  },

  tagline: 'AI engineer in Paris, with a research background and an engineer’s habits.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab

  /** Meta description used for SEO and social previews. */
  description:
    'Salma Borchani is an AI engineer and data scientist in Paris, working across machine learning, generative AI, data engineering and scientific research.',

  /** About copy, first person (brief §2). One string per paragraph. */
  about: [
<<<<<<< HEAD
    "I'm an AI engineer and data scientist based in Paris, with a background in software engineering and applied deep learning research. I've always enjoyed mathematics and the process of breaking down complex problems: understanding what matters, questioning assumptions, exploring different approaches and testing whether a solution actually works.",
    "My journey has taken me from scientific imaging research in the United States to data engineering for a UK-based company and applied AI in cybersecurity in France. Along the way, I've worked on everything from image classification and anomaly detection to real-time data pipelines, retrieval-augmented generation and local language model inference.",
    'What motivates me most is the opportunity to take ownership of a problem and turn an idea into something useful. I enjoy both the technical depth of building systems and the challenge of explaining complex ideas to people with different backgrounds. I want to keep growing as an engineer while developing a broader understanding of how technology, products and business decisions connect.',
=======
    'I’m an AI engineer and data scientist in Paris. I trained as a software engineer at INSAT in Tunis, and I’ve always enjoyed maths, especially the part where you take a messy problem apart: work out what matters, question the assumptions, try a few approaches and check whether the answer actually holds.',
    'During my exchange year at the University of Wyoming, I trained models to spot bad exposures in astronomical survey images, work that ended up in a paper I co-authored. After that I worked remotely as a data engineer for Synapse AI in London, on streaming pipelines, relationship graphs and LLM agents. Since 2025 I’ve been at Sesame IT in Paris, applying machine learning and retrieval to network security, first as an intern and now full time.',
    'The work I enjoy most is owning a problem from start to finish: figuring out what is really being asked, building it, and then explaining it to people who don’t need the internals. I want to keep going deeper as an engineer, and I’m also curious about the other side, where technical choices meet products and business decisions.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
  ],

  /** Values section (brief §7). */
  valuesIntro:
<<<<<<< HEAD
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
=======
    'I’d rather understand why a problem exists than jump straight to a solution. In practice that means designing experiments, building things people can rely on, and sharing what I learn. Longer term, I’d like to be someone a team turns to for hard AI questions, without giving up the hands-on work.',
  values: [
    {
      title: 'Problem first, tools second',
      text: 'I spend time on the problem, the data and the constraints before I pick a model or a framework.',
    },
    {
      title: 'Check, don’t assume',
      text: 'If there is no good way to test something, I build one. At Sesame IT, that meant a network simulation environment.',
    },
    {
      title: 'Reliable and private by default',
      text: 'Integrity checks, tests and careful deployment from day one, and knowing exactly where sensitive data goes.',
    },
    {
      title: 'Owning the whole thing',
      text: 'From requirements to deployment, including the infrastructure a project needs when it doesn’t exist yet.',
    },
    {
      title: 'Different fields, same habit',
      text: 'Telescope survey images, social data, network traffic. Each one started the same way: by looking hard at the data.',
    },
    {
      title: 'Explaining it plainly',
      text: 'I explain technical decisions to engineers, managers and sales teams, in the terms each of them cares about.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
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
