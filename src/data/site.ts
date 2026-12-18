// Organisation details used across the site. Change them here, once.
export const site = {
  name: 'APSCA',
  fullName: 'Action pour la Promotion de la Santé au Cameroun',
  tagline: 'Ensemble pour la santé de nos communautés',
  email: 'actionpromotion.santeca@gmail.com',
  city: 'Yaoundé, Cameroun',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61595207903755',
    linkedin: 'https://www.linkedin.com/company/103661043',
  },
};

// Regional offices (antennes)
export const antennes = [
  { region: 'Centre', city: 'Yaoundé', note: 'Siège' },
  { region: 'Adamaoua', city: 'Ngaoundéré' },
  { region: 'Nord', city: 'Garoua' },
  { region: 'Extrême-Nord', city: 'Maroua' },
];

export const nav = [
  { href: '/a-propos', label: 'À propos' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/projets', label: 'Projets' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/evenements', label: 'Événements' },
  { href: '/conseils-sante', label: 'Conseils santé' },
  { href: '/nous-rejoindre', label: 'Carrières' },
];

// Main menu with sub-menus (header)
export const menu = [
  { label: 'Qui sommes-nous', href: '/a-propos', intro: 'Une ONG camerounaise et un consortium de consultants en santé publique.', links: [
    { href: '/a-propos', label: 'Notre mission' },
    { href: '/a-propos#objectifs', label: 'Nos objectifs stratégiques' },
    { href: '/projets', label: 'Nos projets' },
    { href: '/nous-rejoindre', label: 'Carrières' },
    { href: '/contact', label: 'Contact' },
  ] },
  { label: 'Notre expertise', href: '/expertise', intro: 'Gestion de projets, mise en œuvre, conformité, suivi-évaluation, recherche.', links: 'services' },
  { label: 'Santé', href: '/conseils-sante', intro: 'Des conseils clairs pour protéger votre santé et celle de votre famille.', links: [
    { href: '/conseils-sante', label: 'Tous les conseils santé' },
  ], fromConseils: true },
  { label: 'Salle de presse', href: '/actualites', intro: 'Nos activités, nos événements et nos webinaires.', links: [
    { href: '/actualites', label: 'Actualités' },
    { href: '/evenements', label: 'Événements et webinaires' },
    { href: '/rss.xml', label: 'Flux RSS' },
  ] },
];

// Strategic objectives (from APSCA's statutes as shown on the previous site)
export const domaines = [
  { title: 'Renforcer les systèmes de santé', text: 'Consolider les structures sanitaires et les systèmes communautaires pour qu’ils tiennent face aux crises.' },
  { title: 'Promouvoir la santé publique', text: 'Faire connaître et rendre accessibles les services essentiels : VIH, tuberculose, paludisme, santé de la mère et de l’enfant.' },
  { title: 'Apporter une expertise technique', text: 'Accompagner le développement d’outils stratégiques et la gestion des données sanitaires.' },
  { title: 'Gérer des projets de santé', text: 'Concevoir, mettre en œuvre et évaluer des programmes de santé publique utiles aux communautés.' },
  { title: 'Renforcer les capacités', text: 'Former, encadrer et superviser les personnels de santé et les agents de santé communautaires.' },
  { title: 'Construire des partenariats', text: 'Travailler avec les institutions publiques, les partenaires techniques et financiers et la société civile.' },
  { title: 'Engager les communautés', text: 'Garantir une participation active et inclusive des communautés aux décisions qui concernent leur santé.' },
];

// Projects. Figures were removed until they can be backed by a report.
export const projets = [
  {
    title: 'Suivi dirigé par la communauté, projet RSS C19RM',
    period: 'Mai à décembre 2025',
    status: 'Terminé',
    domain: 'Suivi communautaire',
    image: '/images/projets/suivi-communautaire-illustration.webp',
    imageAlt: 'Une enquêtrice communautaire recueille l’avis d’un usager à l’entrée d’un centre de santé',
    illustration: true,
    photo: { src: '/images/projets/c19rm-01.webp', alt: 'Les participants du projet C19RM réunis', caption: 'Les équipes du projet C19RM.' },
    text: 'Dans le cadre du mécanisme de riposte au COVID-19 (C19RM), APSCA a conduit un volet de suivi dirigé par la communauté dans les districts de santé d’Odza, Biyem-Assi et Efoulan. Les retours des usagers sur la qualité des soins ont été recueillis pour repérer les blocages et plaider pour des améliorations.',
  },
  {
    title: 'Renforcement des capacités des agents de santé communautaires',
    period: '2024 à 2025',
    status: 'À confirmer',
    domain: 'Renforcement des capacités',
    image: '/images/projets/asc-formation-illustration.webp',
    imageAlt: 'Des agents de santé communautaires s’exercent à mesurer le périmètre brachial pendant une formation',
    illustration: true,
    text: 'Formation d’agents de santé communautaires aux soins de santé primaires : prise en charge intégrée des maladies de l’enfant, suivi nutritionnel, surveillance épidémiologique et collecte de données, avec un encadrement et des supervisions formatives.',
  },
  {
    title: 'Sensibilisation au VIH/sida',
    period: '2023',
    status: 'Terminé',
    domain: 'Santé publique',
    image: '/images/projets/vih-sensibilisation-illustration.webp',
    imageAlt: 'Une éducatrice en santé anime une séance de sensibilisation au VIH devant un groupe d’adultes',
    illustration: true,
    text: 'Sessions de sensibilisation sur la prévention du VIH, la lutte contre la stigmatisation et l’orientation vers le dépistage volontaire.',
  },
  {
    title: 'Lutte contre la tuberculose',
    period: '2022',
    status: 'Terminé',
    domain: 'Santé publique',
    image: '/images/projets/tuberculose-illustration.webp',
    imageAlt: 'Un agent de santé communautaire accompagne une patiente sous traitement contre la tuberculose',
    illustration: true,
    text: 'Appui au dépistage actif et au suivi des patients sous traitement, avec un accompagnement pour limiter les abandons de traitement.',
  },
];

// Consultancy and technical services offered by APSCA's consortium of consultants
export const services = [
  { slug: 'gestion-de-projets', title: 'Gestion de projets', text: 'Planification, budgétisation, pilotage et coordination de projets de santé, du montage de la proposition à la clôture.', items: ['Conception de projets et rédaction de propositions', 'Plans de travail, budgets et chronogrammes', 'Coordination des partenaires et des équipes de terrain', 'Rapports techniques et financiers aux bailleurs'] },
  { slug: 'mise-en-oeuvre', title: 'Mise en œuvre de programmes', text: 'Déploiement d’interventions communautaires et en formation sanitaire, en lien avec les districts de santé.', items: ['Sensibilisation et mobilisation communautaire', 'Création de la demande pour le dépistage, la vaccination et les soins', 'Appui aux agents de santé communautaires', 'Suivi dirigé par la communauté'] },
  { slug: 'conformite', title: 'Conformité et gestion des subventions', text: 'Respect des exigences des bailleurs et des procédures nationales, pour des projets transparents et auditables.', items: ['Procédures administratives et financières', 'Préparation aux audits et contrôles', 'Gestion des risques et des sous-subventions', 'Protection des données et consentement'] },
  { slug: 'suivi-evaluation', title: 'Suivi et évaluation', text: 'Des données fiables pour piloter les programmes et rendre compte des résultats.', items: ['Cadres de suivi-évaluation et indicateurs', 'Qualité et réconciliation des données', 'Systèmes d’information sanitaire et tableaux de bord', 'Évaluations à mi-parcours et finales'] },
  { slug: 'recherche', title: 'Recherche', text: 'Des études rigoureuses pour comprendre les besoins et mesurer ce qui marche.', items: ['Recherche opérationnelle et études de mise en œuvre', 'Enquêtes quantitatives et analyses statistiques', 'Études qualitatives : entretiens, groupes de discussion', 'Analyse épidémiologique et rédaction scientifique'] },
  { slug: 'renforcement-des-capacites', title: 'Renforcement des capacités', text: 'Formations pratiques, mentorat et supervision formative pour les personnels de santé et les organisations.', items: ['Formation des agents de santé communautaires', 'Formation en gestion et analyse des données', 'Mentorat et supervision formative', 'Appui organisationnel aux associations locales'] },
  { slug: 'communication', title: 'Communication pour la santé', text: 'Des messages clairs, justes et adaptés aux cultures et aux langues locales.', items: ['Communication pour le changement social et comportemental', 'Contenus pour les réseaux sociaux et la radio', 'Messages en français, en anglais et en langues locales', 'Lutte contre les rumeurs et la désinformation'] },
];

export const themes = ['VIH et hépatites', 'Tuberculose', 'Paludisme', 'Santé de la mère et de l’enfant', 'Vaccination', 'Choléra et urgences sanitaires', 'Couverture Santé Universelle', 'Santé des adolescents'];
