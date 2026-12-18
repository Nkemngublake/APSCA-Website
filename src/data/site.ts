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

export const nav = [
  { href: '/a-propos', label: 'À propos' },
  { href: '/projets', label: 'Projets' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/conseils-sante', label: 'Conseils santé' },
  { href: '/nous-rejoindre', label: 'Nous rejoindre' },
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
    image: '/images/projets/c19rm-01.webp',
    imageAlt: 'Participants du projet C19RM réunis devant un bâtiment',
    text: 'Dans le cadre du mécanisme de riposte au COVID-19 (C19RM), APSCA a conduit un volet de suivi dirigé par la communauté dans les districts de santé d’Odza, Biyem-Assi et Efoulan. Les retours des usagers sur la qualité des soins ont été recueillis pour repérer les blocages et plaider pour des améliorations.',
  },
  {
    title: 'Renforcement des capacités des agents de santé communautaires',
    period: '2024 à 2025',
    status: 'À confirmer',
    domain: 'Renforcement des capacités',
    image: '/images/projets/asc-formation-01.webp',
    imageAlt: 'Session de formation d’agents de santé communautaires en salle',
    text: 'Formation d’agents de santé communautaires aux soins de santé primaires : prise en charge intégrée des maladies de l’enfant, suivi nutritionnel, surveillance épidémiologique et collecte de données, avec un encadrement et des supervisions formatives.',
  },
  {
    title: 'Sensibilisation au VIH/sida',
    period: '2023',
    status: 'Terminé',
    domain: 'Santé publique',
    text: 'Sessions de sensibilisation sur la prévention du VIH, la lutte contre la stigmatisation et l’orientation vers le dépistage volontaire.',
  },
  {
    title: 'Lutte contre la tuberculose',
    period: '2022',
    status: 'Terminé',
    domain: 'Santé publique',
    text: 'Appui au dépistage actif et au suivi des patients sous traitement, avec un accompagnement pour limiter les abandons de traitement.',
  },
];
