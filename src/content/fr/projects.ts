import type { ProjectTranslation } from '../../i18n/merge';

/**
 * French translations of the case studies, keyed by slug.
 * Only text is translated here; facts that don't change with language
 * (slugs, stack, visibility, metric values, links) come from ../projects.ts.
 * Metric entries are matched by position.
 */
export const projectsFr: Record<string, ProjectTranslation> = {
  'private-ai-engineering-knowledge': {
    title: 'IA privée pour la connaissance technique',
    summary:
<<<<<<< HEAD
      'Une plateforme de génération augmentée par la recherche (RAG) auto-hébergée pour la connaissance technique, fondée sur une inférence privée afin de garder la maîtrise des données internes.',
=======
      'Une plateforme RAG auto-hébergée pour retrouver la connaissance technique, avec une inférence en interne pour garder la maîtrise des données.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['RAG', 'Data engineering', 'Infrastructure IA'],
    dates: '2025 – aujourd’hui',
    context: 'Projet professionnel en cours chez Sesame IT, à Paris.',
    problem:
      'La connaissance technique est dispersée entre dépôts de code, pull requests, tickets, modifications de code et discussions techniques. Lors d’une investigation ou d’une décision technique, le contexte pertinent est difficile à retrouver.',
    contribution: [
      'Conception et réalisation d’une plateforme auto-hébergée pour ingérer et organiser la connaissance technique, avec synchronisation automatisée.',
      'Construction de la chaîne d’indexation : résumés assistés par LLM, découpage déterministe tenant compte des tokens et embeddings incrémentaux.',
      'Mise en œuvre de composants de recherche sémantique et hybride.',
      'Recours à une inférence locale et privée pour garder la maîtrise des données internes.',
      'Ajout de contrôles d’intégrité automatisés, d’un suivi des versions de modèles et de mécanismes de reprise des services.',
    ],
    approach: [
      'Ingestion et normalisation des documents sources',
      'Résumés assistés par LLM',
      'Segmentation déterministe tenant compte des tokens',
      'Embeddings incrémentaux stockés dans une base de données vectorielle',
      'Recherche sémantique et hybride',
    ],
    insight:
<<<<<<< HEAD
      'Une recherche d’information n’est fiable que si l’index qui la sous-tend l’est aussi. Le découpage déterministe, les mises à jour incrémentales et la validation de l’intégrité rendent le système maintenable et son comportement explicable — et l’inférence privée garde la connaissance confidentielle en interne.',
=======
      'Une réponse n’est fiable que si l’index derrière elle l’est. Le découpage déterministe, les mises à jour incrémentales et les contrôles d’intégrité gardent le système maintenable et son comportement explicable. L’inférence privée, elle, garde la connaissance confidentielle dans l’entreprise.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome:
      'Les composants d’ingestion, d’indexation, d’inférence locale et de recherche sont réalisés. La génération de réponses entièrement fondées sur des sources est encore en développement.',
    status: 'En développement',
    confidentiality:
      'Projet d’entreprise. Les noms internes, chiffres, schémas d’architecture et détails d’infrastructure ne sont pas publiés.',
  },

  'astronomical-image-quality': {
    title: 'Deep learning pour la qualité des images astronomiques',
    summary:
<<<<<<< HEAD
      'Du deep learning semi-supervisé pour repérer les expositions de mauvaise qualité dans les grands relevés d’imagerie astronomique — une recherche devenue un article scientifique co-écrit.',
=======
      'Du deep learning semi-supervisé pour repérer les expositions de mauvaise qualité dans les grands relevés astronomiques. La méthode a été publiée dans un article dont je suis co-autrice.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['Vision par ordinateur', 'Apprentissage auto-supervisé'],
    organization: 'Université du Wyoming · Département de physique et d’astronomie',
    dates: 'déc. 2023 – mai 2024',
    context:
      'Stage de recherche en deep learning, travail collaboratif avec l’équipe de l’Université du Wyoming, à Laramie (États-Unis).',
    problem:
<<<<<<< HEAD
      'À mesure que les relevés d’imagerie astronomique grandissent, l’inspection manuelle de chaque exposition devient impossible — or les expositions de mauvaise qualité peuvent fausser les analyses scientifiques en aval.',
=======
      'À mesure que les relevés d’imagerie astronomique grandissent, l’inspection manuelle de chaque exposition devient impossible. Or les expositions de mauvaise qualité peuvent fausser les analyses scientifiques en aval.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    contribution: [
      'Contribution au développement et à l’évaluation d’approches de deep learning pour évaluer la qualité des expositions.',
      'Travail sur l’apprentissage auto-supervisé et semi-supervisé en Python et PyTorch.',
      'Co-autrice de l’article scientifique qui en a résulté.',
    ],
    approach: [
      'La méthode publiée combine une représentation d’images issue d’un Vision Transformer auto-supervisé (DINOv2) et un classifieur des k plus proches voisins.',
      'Un petit jeu de données annoté et l’analyse de l’espace de regroupement permettent de séparer les bonnes expositions des mauvaises.',
      'Les candidates ont été vérifiées par inspection visuelle.',
    ],
    insight:
<<<<<<< HEAD
      'Les représentations auto-supervisées permettent d’apprendre à partir de grands volumes d’images non annotées et de ne s’appuyer que sur un petit jeu annoté — une approche pratique dès que les annotations d’experts sont rares.',
=======
      'Les annotations d’experts coûtent cher. Un modèle auto-supervisé peut apprendre à partir d’énormément d’images non annotées, et un petit jeu annoté suffit ensuite. L’idée vaut bien au-delà de l’astronomie, partout où les annotations sont rares.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome:
      'L’équipe de recherche a identifié des expositions problématiques dans de nouvelles images du relevé, vérifiées par inspection visuelle, et a publié la méthode.',
    metrics: [
      {
        label:
          'expositions problématiques identifiées dans de nouvelles images de la Data Release 11 de DECaLS, puis vérifiées par inspection visuelle',
        attribution: 'Résultat de l’équipe de recherche, tel que rapporté dans l’article publié',
      },
      {
        label: 'd’amélioration relative de la précision de détection par rapport à l’approche de référence',
        attribution: 'Mon résultat de stage · distinct de l’article',
      },
      {
        label: 'de précision pour un modèle de classification des distorsions d’image, évalué sur 10 000 images',
        attribution: 'Mon résultat de stage · distinct de l’article',
      },
    ],
    status: 'Publié',
    links: [{ label: 'Lire l’article sur arXiv' }],
  },

  'network-simulation-ml-validation': {
    title: 'Simulation réseau automatisée & validation ML',
    summary:
<<<<<<< HEAD
      'Faute de données de test représentatives, j’ai construit l’environnement pour les créer — permettant une évaluation contrôlée et reproductible de modèles prédictifs de sécurité.',
=======
      'Nous n’avions pas les données de test nécessaires pour bien évaluer nos modèles de sécurité. J’ai donc construit un environnement qui les génère, avec des scénarios contrôlés et reproductibles.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['Évaluation de modèles', 'Simulation', 'Recherche & ingénierie'],
    dates: '2025 – aujourd’hui',
    context: 'Poste à temps plein chez Sesame IT, à Paris. Réseaux informatiques d’entreprise.',
    problem: 'Les données de test représentatives étaient insuffisantes pour évaluer rigoureusement des modèles prédictifs de cybersécurité.',
    contribution: [
      'Conception, à mon initiative, d’un environnement automatisé de simulation réseau et de génération de données de test synthétiques.',
      'Mise en place de scénarios contrôlés et d’expériences reproductibles.',
      'Évaluation des modèles rendue possible sans dépendre uniquement des données réelles disponibles.',
    ],
    insight:
<<<<<<< HEAD
      'Le plus difficile, pour un modèle, est souvent de prouver qu’il fonctionne. Plutôt que d’ajuster des algorithmes sur des données incapables de répondre à la question, ce travail a créé les conditions nécessaires pour y répondre.',
=======
      'Prouver qu’un modèle fonctionne est souvent plus difficile que de le construire. Ajuster des algorithmes sur des données incapables de répondre à la question ne menait nulle part, alors j’ai construit les conditions pour y répondre.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome: 'Un environnement de simulation automatisé qui permet une évaluation contrôlée et reproductible des modèles prédictifs.',
    status: 'En cours',
    confidentiality: 'Projet d’entreprise. Les scénarios, l’infrastructure de test et les résultats ne sont pas publiés.',
  },

  'ml-enterprise-network-security': {
    title: 'Machine learning pour la sécurité des réseaux d’entreprise',
    summary:
<<<<<<< HEAD
      'Des pipelines ML de détection d’anomalies et d’identification des menaces réseau, associés à une IA fondée sur la recherche d’information pour enrichir les investigations de sécurité.',
=======
      'Des pipelines ML qui détectent anomalies et menaces dans le trafic réseau d’entreprise, et un service fondé sur la recherche d’information qui apporte du contexte aux investigations de sécurité.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['Cybersécurité', 'Détection d’anomalies', 'CRAG'],
    dates: '2025 – aujourd’hui',
    context: 'Poste à temps plein chez Sesame IT, à Paris.',
    problem:
      'Identifier les comportements suspects dans le trafic réseau d’entreprise et enrichir les investigations de sécurité avec le contexte pertinent.',
    contribution: [
      'Conception de pipelines ML pour l’analyse du trafic, la détection d’anomalies et l’identification des menaces.',
      'Intégration d’un mapping MITRE ATT&CK dans l’identification des menaces.',
      'Développement d’un service fondé sur CRAG (génération augmentée par la recherche) qui consolide et enrichit un contexte de sécurité réseau hétérogène.',
    ],
    insight:
<<<<<<< HEAD
      'Les modèles prédictifs signalent ce qui semble inhabituel ; l’IA fondée sur la recherche d’information aide à l’expliquer. Les combiner transforme des alertes brutes en un contexte exploitable par un analyste.',
=======
      'Un modèle peut dire que quelque chose semble inhabituel. En général, il ne peut pas dire pourquoi. Associer détection et recherche d’information donne à l’analyste un contexte sur lequel il peut agir.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome: 'Composants ML et d’enrichissement du contexte réalisés.',
    status: 'En cours',
    confidentiality: 'Projet d’entreprise. Les caractéristiques, règles, techniques et données clients ne sont pas publiées.',
  },

  'social-intelligence-ai-agents': {
    title: 'Social intelligence, données temps réel & agents IA',
    summary:
      'Des pipelines de données et d’embeddings en temps réel, des graphes de relations et des workflows agentiques à base de LLM pour une plateforme de social intelligence.',
    topics: ['IA générative', 'Données en graphe', 'Cloud'],
    organization: 'Synapse AI · Londres (à distance)',
    dates: 'août 2024 – janv. 2025',
    context:
      'Data engineer chez Synapse AI, une plateforme de social intelligence qui aide les entreprises à comprendre les tendances de marché, les influenceurs et leurs relations.',
    problem: 'Transformer des données sociales en informations structurées sur les influenceurs, les relations et les tendances.',
    contribution: [
      'Construction de pipelines de données et d’embeddings en temps réel avec Apache Beam.',
      'Conception de modèles de données et d’un scoring des influenceurs.',
      'Représentation des relations sous forme de graphes dans Memgraph.',
      'Développement d’un service RAG à base de LLM et de workflows agentiques avec LangGraph.',
      'Contribution à l’infrastructure cloud et à l’optimisation de l’inférence, avec GCP, Terraform, Runpod et Hugging Face.',
    ],
    insight:
<<<<<<< HEAD
      'Les graphes capturent ce que les tableaux manquent : qui est lié à qui. Associer des pipelines en streaming, des données en graphe et des workflows LLM relie l’activité brute aux questions que se pose réellement une entreprise.',
=======
      'Certaines questions portent sur des liens plutôt que sur des lignes de tableau : qui influence qui, et comment cela évolue. Envoyer les données en continu dans un graphe et y ajouter des workflows LLM a permis d’y répondre.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome:
      'Livraison de pipelines, de modèles de graphe et de composants RAG / agentiques, et réduction du temps d’activation GPU grâce à l’optimisation du démarrage à froid.',
    metrics: [
      {
        label: 'de réduction du temps d’activation GPU grâce à l’optimisation du démarrage à froid',
        attribution: 'Résultat rapporté, Synapse AI · pas un chiffre global de latence ou de coût',
      },
    ],
    status: 'Terminé',
  },

  'real-time-industrial-cybersecurity': {
    title: 'IA temps réel pour la cybersécurité industrielle',
    summary:
<<<<<<< HEAD
      'Un moteur ML temps réel pour les réseaux industriels (OT), combinant détection d’anomalies et classification supervisée — testé, conteneurisé et déployé.',
=======
      'Un moteur ML temps réel pour les réseaux industriels (OT), qui combine détection d’anomalies et classification supervisée. Il a été testé, conteneurisé et déployé.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['Inférence en streaming', 'MLOps', 'Cybersécurité'],
    dates: 'févr. – août 2025',
    context: 'Stage en ingénierie IA chez Sesame IT, à Paris.',
    problem:
      'Analyser en temps réel le trafic des réseaux industriels pour identifier les comportements suspects et les menaces dans les environnements de technologies opérationnelles.',
    contribution: [
      'Combinaison de détection d’anomalies et de classification supervisée sur le trafic réseau.',
      'Développement d’un pipeline d’inférence Python en multiprocessing.',
      'Mise en place de tests unitaires, de la conteneurisation et de workflows de déploiement CI/CD.',
    ],
    insight:
<<<<<<< HEAD
      'Un modèle n’est utile en production que si le pipeline qui l’entoure l’est aussi : le traitement parallèle, les tests et le déploiement automatisé faisaient autant partie du travail que les modèles.',
=======
      'Un modèle n’aide en production que si le pipeline autour tient la route. Le traitement parallèle, les tests et le déploiement automatisé faisaient autant partie du travail que les modèles.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome: 'Déployé en environnements de pré-production et de production.',
    status: 'Terminé',
    confidentiality: 'Projet d’entreprise. Les performances et les détails du système ne sont pas publiés.',
  },

  'thermal-object-detection': {
    title: 'Détection d’objets sur images thermiques',
    summary:
<<<<<<< HEAD
      'Un modèle à base de CNN pour détecter des objets routiers sur des images thermiques, dans un contexte d’aide à la conduite — une première base en vision par ordinateur.',
=======
      'Un CNN qui détecte des objets routiers sur des images thermiques, pour l’aide à la conduite. Mon premier projet de vision par ordinateur.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    topics: ['Deep learning', 'Détection d’objets'],
    organization: 'Sagemcom · Tunisie',
    dates: 'juil. – août 2022',
    context: 'Stage de deux mois en machine learning chez Sagemcom, en Tunisie.',
    problem: 'Détecter des objets routiers à partir d’images thermiques dans un contexte d’aide à la conduite.',
    contribution: ['Développement d’un modèle de détection d’objets à base de CNN sur des images thermiques.'],
<<<<<<< HEAD
    insight: 'Une première base en vision par ordinateur, prolongée ensuite par la recherche en imagerie astronomique.',
=======
    insight: 'C’est là que j’ai commencé la vision par ordinateur, et cela m’a menée directement au travail sur les images que j’ai fait ensuite dans le Wyoming.',
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
    outcome: 'Un modèle de détection à base de CNN opérationnel, livré pendant le stage.',
    status: 'Terminé',
  },
};
