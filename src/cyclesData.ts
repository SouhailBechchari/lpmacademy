export type CycleStatus = 'ouvert' | 'bientot' | 'brouillon'
export type CityStatus = 'ouvert' | 'bientot'

export type CycleCity = {
  nom: string
  statut: CityStatus
  dates: string
  groupe: string
}

export type CycleSession = {
  badgeDay: string
  badgeMonth: string
  label: string
  title: string
  text: string
}

export type Cycle = {
  id: string
  name: string
  short: string
  category: string
  public: string
  statut: CycleStatus
  byCity: boolean
  formatLine: string
  heroSubtitle: string
  description: string
  affiche?: string
  afficheAlt?: string
  brochure?: string
  sessions: CycleSession[]
  cities?: CycleCity[]
  price?: { amount: string; unit: string; includes: string[]; note: string }
  trainers?: { name: string; role: string; photo?: string }[]
}

export const CYCLES: Cycle[] = [
  {
    id: 'bpo',
    name: 'Bonnes Pratiques Officinales (BPO)',
    short: 'BPO',
    category: 'Qualité & conformité',
    public: 'Pharmaciens + collaborateurs',
    statut: 'ouvert',
    byCity: true,
    formatLine: 'Caravane · 7 villes · Casablanca ouverte en premier',
    heroSubtitle:
      "Un cycle complet pour mettre votre officine en conformité, structurer vos pratiques et préparer sereinement une inspection — 100 % en référence à la ligne directrice AMMPS.",
    description: 'Mise en conformité AMMPS, classeur qualité inclus.',
    affiche: '/cycles/affiche-bpo-casablanca-v2.jpg',
    afficheAlt: 'Affiche Cycle BPO Casablanca — Pharmacien Manager Academy',
    brochure: '/cycles/brochure-bpo-casablanca.pdf',
    sessions: [
      {
        badgeDay: '07',
        badgeMonth: 'JAN',
        label: 'Séance 1',
        title: "Structure et organisation de l'officine",
        text: "Cadre légal et responsabilité du titulaire. Équipe, locaux, équipements, sécurité informatique. Approvisionnement, réception, stockage, péremptions et préparations.",
      },
      {
        badgeDay: '21',
        badgeMonth: 'JAN',
        label: 'Séance 2',
        title: 'Actes pharmaceutiques et gestion des écarts',
        text: "Analyse de l'ordonnance, refus légitime et intervention. Conseil sans ordonnance. Pharmacovigilance, périmés, plaintes et rappels de lots. Cas pratiques.",
      },
      {
        badgeDay: '04',
        badgeMonth: 'FÉV',
        label: 'Séance 3',
        title: 'Manuel qualité, procédures et inspection simulée',
        text: "Documentation et auto-évaluation. Manuel qualité. Jeu de rôle autour d'une inspection d'officine. Quiz final, remise des attestations et des classeurs.",
      },
    ],
    cities: [
      { nom: 'Casablanca', statut: 'ouvert', dates: 'Jeudis 7 & 21 janvier · 4 février 2027', groupe: 'Groupe 1' },
      { nom: 'Rabat', statut: 'bientot', dates: 'Jeudis 25 mars · 1er & 8 avril 2027', groupe: 'Groupe 2' },
      { nom: 'Marrakech', statut: 'bientot', dates: 'Vendredi 23 & samedi 24 avril 2027', groupe: 'Groupe 3' },
      { nom: 'Fès', statut: 'bientot', dates: 'Vendredi 7 & samedi 8 mai 2027', groupe: 'Groupe 4' },
      { nom: 'Tanger', statut: 'bientot', dates: 'Vendredi 28 & samedi 29 mai 2027', groupe: 'Groupe 5' },
      { nom: 'Oujda · Berkane', statut: 'bientot', dates: 'Vendredi 11 & samedi 12 juin 2027', groupe: 'Groupe 6' },
      { nom: 'Agadir', statut: 'bientot', dates: 'Vendredi 25 & samedi 26 juin 2027', groupe: 'Groupe 7' },
    ],
    price: {
      amount: '3 500 DH HT',
      unit: 'par pharmacie · titulaire et ses collaborateurs',
      includes: [
        '3 séances en présentiel pour le pharmacien',
        '2 webinaires à distance pour ses collaborateurs',
        'Classeur qualité personnalisé',
        'Livret de synthèse + attestations',
      ],
      note: "Possibilité de remboursement dans le cadre des Contrats Spéciaux de Formation (CSF) de l'OFPPT, à voir directement avec l'OFPPT.",
    },
    trainers: [
      { name: 'Dr Hafid CHAFIK', role: "Docteur en pharmacie, gérant d'ESCULAB EXPERT · 25 ans d'expérience dans l'industrie pharmaceutique (assurance qualité, affaires réglementaires)", photo: '/cycles/formateurs/hafid-chafik.jpeg' },
      { name: 'Dr Khalid MHAOUD', role: "Pharmacien d'officine et ancien directeur de sites industriels pharmaceutiques", photo: '/cycles/formateurs/khalid-mhaoud.jpeg' },
    ],
  },
  {
    id: 'dermo-conseil-expert',
    name: 'Dermo Conseil Expert',
    short: 'Dermo Conseil Expert',
    category: 'Dermocosmétique',
    public: 'Pharmaciens',
    statut: 'bientot',
    byCity: false,
    formatLine: 'Casablanca + à distance (hybride)',
    heroSubtitle: 'Lire une peau, bâtir la bonne routine, fidéliser au comptoir.',
    description: 'Lire une peau, bâtir la bonne routine, fidéliser au comptoir.',
    sessions: [],
  },
  {
    id: 'nutrition-micronutrition-expert',
    name: 'Nutrition & Micronutrition Expert',
    short: 'Nutrition & Micronutrition',
    category: 'Nutrition',
    public: 'Pharmaciens',
    statut: 'bientot',
    byCity: false,
    formatLine: 'Casablanca + à distance (hybride)',
    heroSubtitle: 'Conseiller juste sur les demandes qui explosent au comptoir.',
    description: 'Conseiller juste sur les demandes qui explosent au comptoir.',
    sessions: [],
  },
  {
    id: 'management-officinal',
    name: 'Management officinal',
    short: 'Management officinal',
    category: 'Management',
    public: 'Pharmaciens',
    statut: 'bientot',
    byCity: false,
    formatLine: 'Casablanca + à distance (hybride)',
    heroSubtitle: "Piloter son officine par les chiffres : gestion, trésorerie, stocks, data.",
    description: "Piloter son officine par les chiffres : gestion, trésorerie, stocks, data.",
    sessions: [],
  },
  {
    id: 'comptoir-pro',
    name: 'Comptoir Pro',
    short: 'Comptoir Pro',
    category: 'Collaborateurs',
    public: 'Collaborateurs (parapharmaciens, aide-pharmaciens, préparateurs…)',
    statut: 'bientot',
    byCity: false,
    formatLine: 'Casablanca + à distance (hybride)',
    heroSubtitle: 'Les bons gestes au comptoir : conseil, hygiène, traçabilité, vente responsable.',
    description: 'Les bons gestes au comptoir : conseil, hygiène, traçabilité, vente responsable.',
    sessions: [],
  },
]

export function getCycle(id?: string) {
  return CYCLES.find((c) => c.id === id)
}
