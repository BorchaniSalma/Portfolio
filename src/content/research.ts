import type { Publication } from './types';

/**
 * Publications (brief §4 Project 6 and §5).
 * The venue is shown as reported in the résumé. Add a DOI only after
 * verifying it on the journal's landing page.
 */
export const publications: Publication[] = [
  {
    title: 'A Semi-Supervised Learning Method for the Identification of Bad Exposures in Large Imaging Surveys',
    authorsShort: 'Yufeng Luo et al., including Salma Borchani',
    role: 'Co-author',
    venue: 'Open Journal of Astrophysics',
    venueNote: 'Also available as arXiv:2507.12784',
    arxivId: '2507.12784',
    url: 'https://arxiv.org/abs/2507.12784',
    laySummary:
<<<<<<< HEAD
      'Modern sky surveys capture far more images than people can inspect by hand, and poor-quality exposures can affect the science built on top of them. The paper shows how a model that learned what astronomical images look like — mostly without labels — can flag the bad ones using only a small set of labelled examples.',
=======
      'Modern sky surveys capture far more images than people can inspect by hand, and poor-quality exposures can affect the science built on top of them. The paper shows how a model that learned what astronomical images look like, mostly without labels, can flag the bad ones using only a small set of labelled examples.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    method:
      'A self-supervised Vision Transformer (DINOv2) produces image representations; a k-nearest-neighbour classifier, trained on a small labelled set, separates good and bad exposures in that representation space.',
    teamResult: {
      value: '780',
      label: 'problematic exposures identified in new imaging for DECaLS Data Release 11 and verified by visual inspection',
      attribution: 'Result of the research team, as reported in the paper',
      visibility: 'public',
    },
    doi: '',
  },
];
