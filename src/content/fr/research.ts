import type { PublicationTranslation } from '../../i18n/merge';

/** Keyed by arXiv id. The paper title stays in its original (English) form. */
export const publicationsFr: Record<string, PublicationTranslation> = {
  '2507.12784': {
    authorsShort: 'Yufeng Luo et al., dont Salma Borchani',
    role: 'Co-autrice',
    venueNote: 'Également disponible : arXiv:2507.12784',
    laySummary:
<<<<<<< HEAD
      'Les relevés du ciel modernes produisent bien plus d’images qu’on ne peut en inspecter à la main, et les expositions de mauvaise qualité peuvent affecter la science qui en découle. L’article montre comment un modèle qui a appris à quoi ressemblent les images astronomiques — en grande partie sans annotations — peut repérer les mauvaises à partir d’un petit ensemble d’exemples annotés.',
=======
      'Les relevés du ciel modernes produisent bien plus d’images qu’on ne peut en inspecter à la main, et les expositions de mauvaise qualité peuvent affecter la science qui en découle. L’article montre comment un modèle qui a appris à quoi ressemblent les images astronomiques, en grande partie sans annotations, peut repérer les mauvaises à partir d’un petit ensemble d’exemples annotés.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    method:
      'Un Vision Transformer auto-supervisé (DINOv2) produit des représentations d’images ; un classifieur des k plus proches voisins, entraîné sur un petit ensemble annoté, sépare les bonnes et les mauvaises expositions dans cet espace de représentation.',
    teamResult: {
      label: 'expositions problématiques identifiées dans de nouvelles images de la Data Release 11 de DECaLS et vérifiées par inspection visuelle',
      attribution: 'Résultat de l’équipe de recherche, tel que rapporté dans l’article',
    },
  },
};
