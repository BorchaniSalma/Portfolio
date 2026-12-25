/** French text for src/content/activities.ts, keyed by activity id. */
import type { Activity } from '../activities';

export type ActivityTranslation = Partial<Pick<Activity, 'title' | 'role' | 'organization' | 'place' | 'dates' | 'summary' | 'story' | 'highlights'>>;

export const activitiesFr: Record<string, ActivityTranslation> = {
  'ieee-computer-society': {
    title: 'Vice-présidente, IEEE INSAT Computer Society Chapter',
    role: 'Vice-présidente',
    place: 'Tunis, Tunisie',
    summary: 'Co-direction d’un chapitre étudiant de plus de 300 membres avec un bureau de 7 personnes.',
    story: [
      'J’ai décidé de sortir de ma zone de confort et je suis devenue vice-présidente du chapitre, responsable de plus de 300 membres aux côtés d’un bureau exécutif inspirant de sept personnes.',
      'Nous nous sommes concentrés sur la progression de nos membres et sur l’accompagnement de celles et ceux qui voulaient sortir de leurs habitudes. J’ai fait ma première prise de parole devant un large public lors de notre assemblée générale, et j’ai appris que le travail d’équipe est la clé de toute mission.',
    ],
    highlights: ['Plus de 300 membres', 'Bureau exécutif de 7 personnes', 'Première prise de parole en assemblée générale'],
  },
  'tunsa-ticad8': {
    title: 'TUNSA : événement parallèle de la TICAD 8 sur la coopération spatiale',
    role: 'Membre du comité d’organisation · responsable de l’équipe IT de TUNSA',
    organization: 'TUNSA, Association tunisienne de l’espace',
    place: 'Cité des Sciences, Tunis, Tunisie',
    summary:
      'Représentation de l’Association tunisienne de l’espace au comité d’organisation d’un événement parallèle de la TICAD 8 sur la coopération spatiale entre le Japon, l’Afrique et la Tunisie, en présence de représentants de la JAXA et de l’UNOOSA.',
    story: [
      'J’ai représenté TUNSA au comité d’organisation de l’événement parallèle de la TICAD 8 consacré à la coopération japono-africaine et tunisienne dans les activités spatiales et satellitaires, à la Cité des Sciences de Tunis.',
      'L’événement a montré comment la technologie spatiale peut soutenir le développement durable, avec des universités et entreprises japonaises, des institutions tunisiennes et des représentants de la JAXA et du Bureau des affaires spatiales des Nations unies.',
    ],
    highlights: ['Représentants de la JAXA et de l’UNOOSA', 'Coopération spatiale Japon–Afrique–Tunisie'],
  },
  'thomas-jefferson-scholarship': {
    title: 'Programme de bourses Thomas Jefferson',
    role: 'Boursière et ambassadrice culturelle de la Tunisie',
    organization: 'Département d’État américain · IREX',
    place: 'Université du Wyoming, États-Unis',
    summary: 'L’une des 27 boursières et boursiers sélectionnés parmi plus de 10 000 candidatures pour une année d’échange aux États-Unis.',
    story: [
      'Sur plus de 10 000 candidatures, j’ai fait partie des 27 personnes sélectionnées. J’ai passé l’année universitaire à étudier l’astrophysique à l’Université du Wyoming en représentant la Tunisie comme ambassadrice culturelle.',
      'Un rêve devenu réalité, qui m’a ouvert les portes de la recherche en deep learning sur des images astronomiques.',
    ],
    highlights: ['27 sélectionnés sur plus de 10 000 candidatures', 'Astrophysique à l’Université du Wyoming'],
  },
  'presidents-list': {
    title: 'President’s List, Université du Wyoming',
    organization: 'Université du Wyoming',
    place: 'Laramie, Wyoming, États-Unis',
    dates: 'Automne 2023',
    summary: 'Une moyenne de 4,0 au semestre d’automne de mon année d’échange.',
    story: ['Inscrite sur la President’s List pour une moyenne de 4,0 au semestre d’automne de mon année d’échange.'],
  },
  'irex-panelist': {
    title: 'Intervenante, orientation pré-départ de la promotion 2025',
    role: 'Intervenante alumni',
    organization: 'IREX · Programme de bourses Thomas Jefferson',
    place: 'Tunisie',
    summary: 'Partage de mon expérience aux États-Unis et de conseils pratiques avec la promotion suivante.',
    story: [
      'J’ai participé à l’orientation pré-départ de la promotion 2025 en tant qu’intervenante, pour raconter mon parcours aux États-Unis et partager des conseils avec les nouveaux boursiers. Redonner à cette communauté est un honneur.',
    ],
  },
  'laramie-project': {
    title: 'The Laramie Project',
    role: 'Comédienne, dans le rôle de Zubaida Ula',
    organization: 'Université du Wyoming',
    place: 'Laramie, Wyoming, États-Unis',
    summary: 'Le rôle de Zubaida Ula dans The Laramie Project, proposé par mon professeur de théâtre, l’un des producteurs.',
    story: [
      'Mon professeur de théâtre, qui était l’un des producteurs, m’a proposé le rôle de Zubaida Ula dans The Laramie Project. J’en étais tellement honorée.',
      'Jouer dans ce spectacle a été incroyable : j’ai rencontré des personnes talentueuses, professionnels comme étudiants, et découvert ma passion pour le jeu d’actrice. Une expérience unique dont je suis reconnaissante.',
    ],
  },
  'wellness-ambassador': {
    title: 'Ambassadrice bien-être',
    role: 'Bénévole, 80 heures',
    organization: 'Wellness Center de l’Université du Wyoming',
    place: 'Laramie, Wyoming, États-Unis',
    summary: '80 heures de bénévolat : campagnes de vaccination, gestion du stress et vélos à smoothies, plus des formations en prévention du suicide et aux premiers secours.',
    story: [
      'En tant qu’ambassadrice bien-être, j’ai fait 80 heures de bénévolat : campagnes de vaccination, activités de gestion du stress, vélos à smoothies, et des formations en prévention du suicide et aux premiers secours.',
    ],
    highlights: ['80 heures de bénévolat', 'Formations prévention du suicide et premiers secours'],
  },
  'latina-youth-conference': {
    title: 'Mentore, Wyoming Latina Youth Conference',
    dates: 'Mai 2024',
    role: 'Mentore universitaire · certificat de leadership',
    organization: 'Université du Wyoming',
    place: 'Wyoming, États-Unis',
    summary: 'Mentorat de jeunes participantes à la Latina Youth Conference, et un certificat de leadership de l’Université du Wyoming.',
    story: [
      'Être mentore à la Latina Youth Conference m’a permis de redonner à la communauté et de grandir en tant que leader. Avec de jeunes talents d’horizons très variés, nous avons partagé nos histoires et nos idées, et appris les unes des autres.',
      'J’en retiens l’importance d’une communication empathique et du mentorat, et j’y ai obtenu un certificat de leadership de l’Université du Wyoming.',
    ],
    highlights: ['Certificat de leadership, Université du Wyoming'],
  },
  'udacity-ml-devops': {
    title: 'Nanodegree Machine Learning DevOps Engineer',
    place: 'En ligne',
    summary: 'Automatiser le développement, le déploiement et le suivi de modèles de ML en production.',
    story: ['Une formation pratique pour automatiser le développement et le suivi de modèles de machine learning, et déployer des modèles prêts pour la production.'],
  },
  'aws-cloud-practitioner': {
    place: 'En ligne',
    summary: 'Les fondamentaux du cloud et les bonnes pratiques AWS.',
    story: ['Certification AWS Certified Cloud Practitioner obtenue.'],
  },
};
