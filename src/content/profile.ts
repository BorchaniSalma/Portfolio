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
      'I build machine learning and AI systems, and I like to understand a problem properly before I write code for it.',
    detail:
      'Right now that means applied AI for network security at Sesame IT in Paris. Before that, I built data pipelines for a London-based company and did deep learning research on astronomical survey images in Wyoming.',
  },

  tagline: 'AI engineer in Paris, with a research background and an engineer’s habits.',

  /** Meta description used for SEO and social previews. */
  description:
    'Salma Borchani is an AI engineer and data scientist in Paris, working across machine learning, generative AI, data engineering and scientific research.',

  /** About copy, first person (brief §2). One string per paragraph. */
  about: [
    'I’m an AI engineer and data scientist in Paris. I trained as a software engineer at INSAT in Tunis, and I’ve always enjoyed maths, especially the part where you take a messy problem apart: work out what matters, question the assumptions, try a few approaches and check whether the answer actually holds.',
    'During my exchange year at the University of Wyoming, I trained models to spot bad exposures in astronomical survey images, work that ended up in a paper I co-authored. After that I worked remotely as a data engineer for Synapse AI in London, on streaming pipelines, relationship graphs and LLM agents. Since 2025 I’ve been at Sesame IT in Paris, applying machine learning and retrieval to network security, first as an intern and now full time.',
    'The work I enjoy most is owning a problem from start to finish: figuring out what is really being asked, building it, and then explaining it to people who don’t need the internals. I want to keep going deeper as an engineer, and I’m also curious about the other side, where technical choices meet products and business decisions.',
  ],

  /** Values section (brief §7). */
  valuesIntro:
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
