/**
 * Life beyond work: leadership, community, the stage, honours and
 * certifications. Each entry belongs to a planet of the universe.
 * Sources: Salma's LinkedIn posts and her own descriptions (Dec 2026).
 *
 * `visibility: 'pending'` = a detail needs confirming before it can be shown.
 * Only 'public' entries are shown. An empty `dates` is simply not displayed.
 */
import type { Visibility } from './types';
import type { Locale } from '../i18n/ui';

export type ActivityKind = 'leadership' | 'community' | 'stage' | 'honour' | 'certification' | 'association';

/** The planets of the universe (see docs/WORLD_PLAN.md). */
export type Planet = 'origins' | 'observatory' | 'stage' | 'data' | 'cyber' | 'lab';

export interface Activity {
  id: string;
  kind: ActivityKind;
  planet: Planet;
  title: string;
  role?: string;
  organization: string;
  place: string;
  /** As it should be displayed; leave '' until confirmed. */
  dates: string;
  /** Sort key YYYY or YYYY-MM; '' until confirmed. */
  start: string;
  /** One sentence for cards. */
  summary: string;
  /** Short story in Salma's voice, first person. One string per paragraph. */
  story: string[];
  /** Key figures, written exactly as they can be published. */
  highlights?: string[];
  link?: { label: string; href: string };
  /** Photos in /public/images/activities/ (described in both languages). */
  photos?: { src: string; alt: Record<Locale, string> }[];
  /** A short video in /public/media/, with a poster image. */
  video?: { src: string; poster: string; label: Record<Locale, string> };
  visibility: Visibility;
}

export const activities: Activity[] = [
  /* ---------------- Origins: Tunisia ---------------- */
  {
    id: 'ieee-computer-society',
    kind: 'leadership',
    planet: 'origins',
    title: 'Vice-chair, IEEE INSAT Computer Society Chapter',
    role: 'Vice Chairwoman',
    organization: 'IEEE INSAT Student Branch, Computer Society Chapter',
    place: 'Tunis, Tunisia',
    dates: '', // TODO(Salma): years
    start: '',
    summary: 'Co-led a student chapter of 300+ members with a 7-person executive board.',
    story: [
      'I decided it was time to step out of my comfort zone and became vice-chair of the chapter, responsible for more than 300 members alongside an inspiring executive board of seven.',
      'We focused on our members’ growth and on helping everyone who wanted to break their usual patterns. I gave my first talk in front of a large audience at our general assembly, and learned that teamwork is the key to any mission.',
    ],
    highlights: ['300+ members', '7-person executive board', 'First public talk at the general assembly'],
    visibility: 'public',
  },
  {
    id: 'tunsa-ticad8',
    kind: 'association',
    planet: 'origins',
    title: 'TUNSA: TICAD 8 parallel event on space cooperation',
    role: 'Organising committee member · IT team lead at TUNSA',
    organization: 'TUNSA, Tunisian Space Association',
    place: 'Science City, Tunis, Tunisia',
    dates: '', // TODO(Salma): year of the event, and your IT-team-lead dates
    start: '',
    summary:
      'Represented the Tunisian Space Association on the organising committee of a TICAD 8 parallel event on Japanese–African–Tunisian space cooperation, with JAXA and UNOOSA representatives.',
    story: [
      'I represented TUNSA on the organising committee of the TICAD 8 parallel event on Japanese–African–Tunisian cooperation in space and satellite activities, held at the Science City in Tunis.',
      'The event highlighted how space technology can support sustainable development, with Japanese universities and companies, Tunisian institutions and representatives of JAXA and the United Nations Office for Outer Space Affairs.',
    ],
    highlights: ['JAXA and UNOOSA representatives', 'Japan–Africa–Tunisia space cooperation'],
    photos: [
      { src: '/images/activities/ticad8-tunis.webp', alt: { en: 'Salma with a member of the Japanese delegation at the TICAD 8 parallel event in Tunis', fr: 'Salma avec un membre de la délégation japonaise lors de l’événement parallèle de la TICAD 8 à Tunis' } },
    ],
    visibility: 'public',
  },

  /* ---------------- Observatory: Wyoming ---------------- */
  {
    id: 'thomas-jefferson-scholarship',
    kind: 'honour',
    planet: 'observatory',
    title: 'Thomas Jefferson Scholarship Program',
    role: 'Scholar and cultural ambassador for Tunisia',
    organization: 'U.S. Department of State · IREX',
    place: 'University of Wyoming, USA',
    dates: '2023 – 2024',
    start: '2023-08',
    summary: 'One of 27 scholars selected from 10,000+ applications for an exchange year in the United States.',
    story: [
      'Out of more than 10,000 applications, I was one of the 27 scholars selected. I spent the academic year studying astrophysics at the University of Wyoming and representing Tunisia as a cultural ambassador.',
      'It was a dream come true, and it opened the door to deep learning research on astronomical images.',
    ],
    highlights: ['27 scholars out of 10,000+ applications', 'Astrophysics at the University of Wyoming'],
    photos: [
      { src: '/images/activities/wyoming-tunisian-flag.webp', alt: { en: 'Salma holding the Tunisian flag on the University of Wyoming campus', fr: 'Salma tenant le drapeau tunisien sur le campus de l’Université du Wyoming' } },
      { src: '/images/activities/wyoming-w.webp', alt: { en: 'Salma in front of the giant yellow W of the University of Wyoming', fr: 'Salma devant le grand W jaune de l’Université du Wyoming' } },
      { src: '/images/activities/wyoming-graduation.webp', alt: { en: 'Salma in cap and gown at the University of Wyoming', fr: 'Salma en toge et toque à l’Université du Wyoming' } },
      { src: '/images/activities/tjsp-ceremony.webp', alt: { en: 'Salma receiving her Thomas Jefferson Scholarship Program certificate', fr: 'Salma recevant son certificat du programme Thomas Jefferson' } },
      { src: '/images/activities/tjsp-ceremony-group.webp', alt: { en: 'The Thomas Jefferson scholars holding their certificates', fr: 'Les boursiers Thomas Jefferson avec leurs certificats' } },
    ],
    visibility: 'public',
  },
  {
    id: 'presidents-list',
    kind: 'honour',
    planet: 'observatory',
    title: 'President’s List, University of Wyoming',
    organization: 'University of Wyoming',
    place: 'Laramie, Wyoming, USA',
    dates: 'Fall 2023',
    start: '2023-12',
    summary: '4.0 GPA in the fall semester of my exchange year.',
    story: ['Named to the President’s List for a 4.0 GPA during the fall semester of my exchange year.'],
    visibility: 'public',
  },
  {
    id: 'irex-panelist',
    kind: 'community',
    planet: 'observatory',
    title: 'Panelist, pre-departure orientation of the 2025 TJSP cohort',
    role: 'Alumni panelist',
    organization: 'IREX · Thomas Jefferson Scholarship Program',
    place: 'Tunisia',
    dates: '2025',
    start: '2025',
    summary: 'Shared my U.S. experience and practical tips with the next cohort of scholars.',
    story: [
      'I joined the pre-departure orientation of the 2025 cohort as a panelist, to talk about my journey in the States and share tips with the new scholars. Giving back to this community is an honour.',
    ],
    photos: [
      { src: '/images/activities/tjsp-2025-panel.webp', alt: { en: 'Salma with the other panelists at the 2025 pre-departure orientation', fr: 'Salma avec les autres intervenants de l’orientation pré-départ 2025' } },
    ],
    visibility: 'public',
  },

  /* ---------------- The Stage: passions & community ---------------- */
  {
    id: 'laramie-project',
    kind: 'stage',
    planet: 'stage',
    title: 'The Laramie Project',
    role: 'Actress, as Zubaida Ula',
    organization: 'University of Wyoming',
    place: 'Laramie, Wyoming, USA',
    dates: '', // TODO(Salma): month/year of the show
    start: '',
    summary: 'Played Zubaida Ula in The Laramie Project, a role offered by my theater teacher, one of the producers.',
    story: [
      'My theater teacher, who was one of the producers, offered me the role of Zubaida Ula in The Laramie Project. I was so honoured.',
      'Being in the show was amazing: I met talented people, professionals and students alike, and discovered my passion for acting. It was a special experience and I am grateful for it.',
    ],
    video: {
      src: '/media/laramie-project.mp4',
      poster: '/images/activities/laramie-project-poster.webp',
      label: { en: 'Watch a moment from the show', fr: 'Voir un extrait du spectacle' },
    },
    visibility: 'public',
  },
  {
    id: 'wellness-ambassador',
    kind: 'community',
    planet: 'stage',
    title: 'Wellness Ambassador',
    role: 'Volunteer, 80 hours',
    organization: 'University of Wyoming Wellness Center',
    place: 'Laramie, Wyoming, USA',
    dates: '2023 – 2024',
    start: '2023-09',
    summary: '80 hours of volunteering: vaccination drives, stress-management events and smoothie bikes, plus suicide-prevention and first-aid training.',
    story: [
      'As a wellness ambassador I volunteered for 80 hours: helping with vaccination campaigns, stress-management activities and the smoothie bikes, and completing training in suicide prevention and first aid.',
    ],
    highlights: ['80 volunteer hours', 'Suicide-prevention and first-aid training'],
    photos: [
      { src: '/images/activities/wellness-team.webp', alt: { en: 'Salma with the Wellness Center team at the University of Wyoming', fr: 'Salma avec l’équipe du Wellness Center de l’Université du Wyoming' } },
    ],
    visibility: 'public',
  },
  {
    id: 'latina-youth-conference',
    kind: 'leadership',
    planet: 'stage',
    title: 'College mentor, Wyoming Latina Youth Conference',
    role: 'College mentor · Leadership Certificate',
    organization: 'University of Wyoming',
    place: 'Wyoming, USA',
    dates: 'May 2024',
    start: '2024-05',
    summary: 'Mentored young participants at the Latina Youth Conference and earned a Leadership Certificate from the University of Wyoming.',
    story: [
      'Mentoring at the Latina Youth Conference let me give back to the community and grow as a leader. Working with talented young people from many backgrounds, we shared stories and ideas and learned from each other.',
      'It reinforced how much empathetic communication and mentorship matter, and earned me a Leadership Certificate from the University of Wyoming.',
    ],
    highlights: ['Leadership Certificate, University of Wyoming'],
    video: {
      src: '/media/latina-leadership-certificate.mp4',
      poster: '/images/activities/latina-certificate-video-poster.webp',
      label: { en: 'Watch: receiving my Leadership Certificate', fr: 'Vidéo : la remise de mon certificat de leadership' },
    },
    photos: [
      { src: '/images/activities/latina-conference.webp', alt: { en: 'Salma at the Wyoming Latina Youth Conference', fr: 'Salma à la Wyoming Latina Youth Conference' } },
      { src: '/images/activities/latina-certificates-group.webp', alt: { en: 'College mentors holding their leadership certificates', fr: 'Les mentors universitaires avec leurs certificats de leadership' } },
      { src: '/images/activities/latina-leadership-certificate.webp', alt: { en: 'Certificate of Leadership awarded to Salma Borchani, 6 May 2024', fr: 'Certificat de leadership décerné à Salma Borchani, le 6 mai 2024' } },
    ],
    visibility: 'public',
  },

  /* ---------------- The Lab: certifications ---------------- */
  {
    id: 'udacity-ml-devops',
    kind: 'certification',
    planet: 'lab',
    title: 'Machine Learning DevOps Engineer Nanodegree',
    organization: 'Udacity',
    place: 'Online',
    dates: '', // TODO(Salma): completion year (your Udacity repos are from Sep–Nov 2023)
    start: '',
    summary: 'Automating ML model development, deployment and monitoring for production.',
    story: ['Hands-on training in automating machine learning development and monitoring, and deploying production-ready models.'],
    visibility: 'public',
  },
  {
    id: 'aws-cloud-practitioner',
    kind: 'certification',
    planet: 'lab',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services',
    place: 'Online',
    dates: '', // TODO(Salma): year
    start: '',
    summary: 'Cloud computing fundamentals and AWS best practices.',
    story: ['Earned the AWS Certified Cloud Practitioner certification.'],
    visibility: 'public',
  },
];

export const publicActivities = activities.filter((a) => a.visibility === 'public');
export const activitiesOn = (planet: Planet) => publicActivities.filter((a) => a.planet === planet);
