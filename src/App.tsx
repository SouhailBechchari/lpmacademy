import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarRange,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  FileText,
  FlaskConical,
  Images,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Monitor,
  Moon,
  Play,
  Plus,
  Quote,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Target,
  Users,
  X,
} from 'lucide-react'
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
  useParams,
  useNavigate,
} from 'react-router-dom'

import { CYCLES, getCycle } from './cyclesData'
import type { Cycle } from './cyclesData'

// ---------------------------------------------------------------------------
// Données (dossier développeur · contenu du site)
// ---------------------------------------------------------------------------

const AGENCY_WA = '212780931067'
const WHATSAPP_ID = AGENCY_WA.replace(/^212/, '07') // 07 80 93 10 67

// Google Apps Script (Google Sheets + email) : coller l'URL Web du déploiement.
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxBq8DIk_emPIaa_ND-Me5C8xchRurIOS2VwnpDPC_IVEsn_WDy7b1oGrXObOLWXUoedg/exec'

const LOCATION_SHORT = "l'Espace Le Carré d'Or"
const LOCATION_FULL = "à l'Espace Le Carré d'Or, à côté de la gare Casa Oasis, Casablanca"
const LOCATION_CARD = "Le Carré d'Or, Casablanca"
const LOCATION_MAPS = 'https://www.google.com/maps/search/?api=1&query=Espace%20Le%20Carr%C3%A9%20d%27Or%20Casablanca'

const MODULES = [
  {
    id: 'pathologies',
    name: 'Pathologies et cas de comptoir',
    short: 'Pathologies',
    photo: '/modules/pathologie.png',
    desc: "Reconnaître, conseiller, orienter : les situations cliniques du quotidien, de l'urgence vitale à l'ordonnance à risque.",
  },
  {
    id: 'nutrition',
    name: 'Nutrition et micronutrition',
    short: 'Nutrition',
    photo: '/modules/nutrition.png',
    desc: "Microbiote, compléments et micronutriments : conseiller juste sur des demandes qui explosent au comptoir.",
  },
  {
    id: 'dermo',
    name: 'Dermocosmétique',
    short: 'Dermocosmétique',
    photo: '/modules/dermocosmetique.png',
    desc: "Lire une peau et bâtir la bonne routine : le conseil dermo qui rassure et fidélise.",
  },
  {
    id: 'management',
    name: 'Management officinal',
    short: 'Management',
    photo: '/modules/management.png',
    desc: "Piloter son officine par les chiffres : gestion, comptabilité, trésorerie, stocks, données et IA.",
  },
  {
    id: 'relation',
    name: 'Développement personnel et relation client',
    short: 'Relation client',
    photo: '/modules/relationclient.png',
    desc: "Mieux écouter, mieux conseiller, mieux vendre : la relation client au service du patient.",
  },
  {
    id: 'naturelles',
    name: 'Médecines naturelles',
    short: 'Médecines naturelles',
    photo: '/modules/medecinenaturelle.png',
    desc: "Phytothérapie et approches naturelles : un conseil complémentaire, maîtrisé et sécurisé.",
  },
]

type WorkshopAudience = 'pharmacien' | 'collaborateur'

type Workshop = {
  id: number
  jour: string
  d: string
  mois: string
  date: string
  module: string
  finalised: boolean
  passed?: boolean
  postponed?: boolean
  photo: string | null
  title: string
  speaker: string
  accro: string | null
  axes?: string[]
  horaires?: string
  audience?: WorkshopAudience
  promoPrice?: number
  distance?: boolean
}

const WORKSHOPS: Workshop[] = [
  {
    id: 1,
    jour: 'Mar',
    d: '6',
    mois: 'oct',
    date: 'mardi 6 oct.',
    module: 'nutrition',
    finalised: true,
    passed: true,
    photo: '/ateliers/Micronutrition à l\'officine.jpg',
    title: "Micronutrition à l'officine : l'atelier immersif pour transformer votre conseil",
    speaker: 'Dr Misk Mouri',
    accro: 'Workshop 100 % interactif : cas de comptoir réels, quiz, mises en situation et fiche pratique clé en main.',
    axes: [
      "Le microbiote : comprendre et l'expliquer simplement.",
      'Probiotiques, prébiotiques, synbiotiques : bien orienter.',
      'Médicament ou complément : faire le bon choix.',
      'Micronutriments selon les pathologies (HTA, diabète, thyroïde).',
      'Cas réels, quiz et arbre décisionnel.',
    ],
  },
  {
    id: 2,
    jour: 'Jeu',
    d: '8',
    mois: 'oct',
    date: 'jeudi 8 oct.',
    module: 'pathologies',
    finalised: true,
    photo: '/ateliers/urgencevitale.jpg',
    title: "Quand l'urgence vitale survient en pleine officine",
    speaker: 'Pr Mohammed Mouhaoui',
    accro: 'Workshop avec simulation : reconnaître les signes de gravité, agir, orienter.',
    axes: [
      'Reconnaître les signes de gravité.',
      'Les gestes immédiats de secours.',
      'Orienter le patient selon la gravité.',
      'Scénario de simulation à distance.',
      "La trousse d'urgence à l'officine.",
    ],
  },
  {
    id: 3,
    jour: 'Mar',
    d: '13',
    mois: 'oct',
    date: 'mardi 13 oct.',
    module: 'management',
    finalised: true,
    photo: '/ateliers/Pharmacien & expert-comptable.jpg',
    title: 'Pharmacien et expert-comptable : décoder la relation pour mieux collaborer',
    speaker: 'Mr Zohair Kazmane',
    accro: 'Décoder la relation entre le pharmacien et son expert-comptable pour mieux collaborer : missions, obligations et bonnes pratiques.',
    axes: [
      'Ce que fait vraiment votre comptable.',
      'Vos obligations et responsabilités.',
      'Zones de tension et erreurs fréquentes.',
      'Outils et bonnes pratiques de collaboration.',
      'Simulations : trésorerie, contrôle fiscal, cession.',
    ],
  },
  {
    id: 4,
    jour: 'Jeu',
    d: '15',
    mois: 'oct',
    date: 'jeudi 15 oct.',
    module: 'pathologies',
    finalised: true,
    photo: '/ateliers/Interactions médicamenteuses.jpg',
    title: "Interactions médicamenteuses à l'officine : les réflexes qui évitent l'iatrogénie",
    speaker: 'Dr Saadia Skalli',
    accro: null,
    axes: [
      "Repérer l'interaction à risque réel.",
      'Interaction réelle ou théorique ?',
      'Conduite à tenir : substituer, adapter, orienter.',
      'Le rôle du pharmacien en pharmacovigilance.',
      'Études de cas concrets.',
    ],
  },
  {
    id: 5,
    jour: 'Mar',
    d: '20',
    mois: 'oct',
    date: 'mardi 20 oct.',
    module: 'relation',
    finalised: true,
    photo: '/ateliers/le comptoir autrement.jpg',
    title: 'Le comptoir autrement : conseiller, convaincre, fidéliser',
    speaker: 'Dr Maha El Hadaj',
    accro: 'Workshop 100 % interactif : écoute active, objections, vente additionnelle et fidélisation (exemples concrets, quiz, jeux).',
    axes: [
      'Écoute active : cerner le vrai besoin.',
      'Un conseil clair, utile et vendeur.',
      'Traiter les objections avec justesse.',
      'Vente additionnelle, sans forcer.',
      "Quiz et plan d'action concret.",
    ],
  },
  {
    id: 6,
    jour: 'Jeu',
    d: '22',
    mois: 'oct',
    date: 'jeudi 22 oct.',
    module: 'management',
    finalised: true,
    photo: '/ateliers/Les angles morts de votre officine.jpg',
    title: "Les angles morts de votre officine : ce que vous ignorez de vos données",
    speaker: 'Dr Nabyl Bentayeb',
    accro: 'Diagnostic data et IA, cas réels, outils prêts à l\u2019emploi.',
    axes: [
      'Le quiz du titulaire, à distance.',
      "Les 5 chiffres qui pilotent l'officine.",
      'Le cash qui dort dans vos rayons.',
      "L'IA à distance sur vos ventes.",
      'Données patients : la limite à ne pas franchir.',
    ],
  },
  {
    id: 7,
    jour: 'Mar',
    d: '27',
    mois: 'oct',
    date: 'mardi 27 oct.',
    module: 'management',
    finalised: true,
    photo: '/ateliers/Les réflexes comptoir.jpg',
    title: "Les réflexes comptoir qui font la différence sur votre chiffre d'affaires",
    speaker: 'Mr Marouane Zahir',
    accro: null,
    axes: [
      'Mieux conseiller pour mieux vendre, sans vente forcée.',
      'Les techniques de vente adaptées au comptoir.',
      'Développer les ventes associées : OTC, parapharmacie, compléments et accessoires.',
      'Détecter les besoins non exprimés et poser les bonnes questions.',
      'Répondre aux objections : prix, hésitation, refus, comparaison.',
      'Cas concrets et mises en situation, réflexes applicables immédiatement.',
    ],
  },
  {
    id: 8,
    jour: 'Jeu',
    d: '29',
    mois: 'oct',
    date: 'jeudi 29 oct.',
    module: 'dermo',
    finalised: true,
    photo: '/ateliers/diagnostic de peau dermocosmétique.jpg',
    title: "Diagnostic de peau à l'officine : le conseil dermocosmétique qui rassure et fidélise",
    speaker: 'Dr Najla Boujaddaini',
    accro: null,
    axes: [
      'Lire une peau : types de peau et vrais besoins.',
      'Le diagnostic express : les bonnes questions au comptoir.',
      'La routine de base : nettoyer, hydrater, protéger, et les actifs clés.',
      'Les cas fréquents : acné, taches, sensibilité, vieillissement.',
      'Le conseil qui fidélise, et savoir quand réorienter.',
    ],
  },
  {
    id: 9,
    jour: 'Mar',
    d: '3',
    mois: 'nov',
    date: 'mardi 3 nov.',
    module: 'nutrition',
    finalised: true,
    photo: null,
    title: "Compléments alimentaires à l'officine : lire une formule, conseiller juste, vendre mieux",
    speaker: 'Dr Misk Mouri',
    accro: null,
    axes: [
      'Les grands axes de la micronutrition : sommeil, stress, immunité, digestion, articulations, ménopause.',
      'Associer les bons actifs et repérer contre-indications et interactions.',
      'Décrypter une formule : formes, biodisponibilité, dosages efficaces.',
      'Gagner en légitimité face à des patients de plus en plus informés.',
    ],
  },
  {
    id: 10,
    jour: 'Sam',
    d: '21',
    mois: 'nov',
    date: 'samedi 21 nov.',
    horaires: '15h – 18h',
    module: 'naturelles',
    finalised: true,
    photo: null,
    title: "La phytothérapie à l'officine : conseiller les plantes efficacement et en toute sécurité",
    speaker: 'Dr Salma Lyoubi Idrissi',
    accro: null,
    axes: [
      "Les fondamentaux de la phytothérapie à l'officine : principes et précautions.",
      'Les plantes par aire thérapeutique : respiratoire, digestive, rhumatologie, sommeil et stress.',
      'Conseiller en sécurité : indications, contre-indications, interactions.',
      'Cas pratiques au comptoir : du savoir au conseil concret.',
    ],
  },
  {
    id: 11,
    jour: 'Mar',
    d: '10',
    mois: 'nov',
    date: 'mardi 10 nov.',
    module: 'management',
    finalised: true,
    photo: null,
    title: "Stocks, périmés et trésorerie : libérez le cash qui dort dans votre officine",
    speaker: 'Dr Abderrafia Hifdi',
    accro: 'Atelier appuyé sur une enquête réelle menée sur 233 officines marocaines.',
    axes: [
      'Diagnostiquer et classer son stock : méthode ABC et taux de rotation.',
      "Sécuriser l'approvisionnement et anticiper les pénuries.",
      'Libérer la trésorerie immobilisée : coût de possession, déstockage ciblé.',
      'Trésorerie et crédit client : délais, créances, relances.',
      "Anti-péremption : FEFO / FIFO, alertes du LGO, organisation de l'équipe.",
    ],
  },
  {
    id: 12,
    jour: 'Jeu',
    d: '12',
    mois: 'nov',
    date: 'jeudi 12 nov.',
    module: 'relation',
    finalised: true,
    postponed: true,
    photo: '/ateliers/managerneuro.png',
    title: 'Manager autrement : les clés neuro-comportementales pour une équipe engagée et performante',
    speaker: 'Mme Ikhlass Ferrane',
    accro: null,
    axes: [
      "Décoder les comportements de l'équipe : les mécanismes neuro-comportementaux et ses propres automatismes managériaux.",
      'Motiver et engager : activer les bons leviers de motivation selon les situations et les collaborateurs.',
      'Désamorcer les conflits : distinguer faits et interprétations, favoriser le dialogue et la recherche de solutions.',
      "Mobiliser et faire grandir son équipe : un leadership bienveillant et exigeant (confiance, autonomie, feedback).",
    ],
  },
  {
    id: 13,
    jour: 'Mar',
    d: '17',
    mois: 'nov',
    date: 'mardi 17 nov.',
    module: 'pathologies',
    finalised: true,
    photo: null,
    title: 'Antibiothérapie des infections courantes en officine : comprendre les stratégies thérapeutiques pour sécuriser la dispensation',
    speaker: 'Pr Amal Mrani Alaoui',
    accro: null,
    axes: [
      "Comprendre la stratégie de l'antibiothérapie : probabiliste, documentée, antibiogramme.",
      'Les infections courantes en ambulatoire : germes, indications, recommandations.',
      'Sécuriser la dispensation : prescription, conseils au patient, antibiorésistance.',
    ],
  },
  {
    id: 14,
    jour: 'Jeu',
    d: '19',
    mois: 'nov',
    date: 'jeudi 19 nov.',
    module: 'management',
    finalised: true,
    photo: '/ateliers/Fiscalite.jpg',
    title: "La fiscalité de l'officine sans stress : IR, TVA et les erreurs à éviter",
    speaker: 'Mr Zohair Kazmane',
    accro: null,
    axes: [
      'Comprendre son régime fiscal en officine.',
      "L'IR au quotidien : de la déclaration au paiement.",
      'La TVA en officine : un mécanisme souvent mal compris.',
      'Les erreurs fréquentes et comment les éviter.',
    ],
  },
  {
    id: 15,
    jour: 'Mar',
    d: '24',
    mois: 'nov',
    date: 'mardi 24 nov.',
    module: 'management',
    finalised: true,
    photo: '/ateliers/Le comptoir qui performe.jpeg',
    title: 'Le comptoir qui performe : du conseil OTC à la vente associée',
    speaker: 'Mr Marouane Zahir',
    accro: null,
    axes: [
      'Mieux conseiller pour mieux vendre, sans forcer.',
      'Les techniques de vente adaptées au comptoir.',
      'Développer les ventes associées : OTC, parapharmacie, compléments.',
      'Détecter les besoins non exprimés et lever les objections.',
      'Cas concrets et réflexes applicables immédiatement.',
    ],
  },
  {
    id: 16,
    jour: 'Jeu',
    d: '26',
    mois: 'nov',
    date: 'jeudi 26 nov.',
    module: 'dermo',
    finalised: true,
    photo: null,
    title: 'Le conseil dermo qui fidélise : les actifs qui marchent et la routine sur-mesure',
    speaker: 'Dr Najla Boujaddaini',
    accro: null,
    axes: [
      'Les actifs qui marchent vraiment : rétinoïdes, vitamine C, niacinamide, acides.',
      "Construire une routine sur-mesure selon la peau et l'objectif.",
      "Associer les actifs sans faux pas : synergies et incompatibilités.",
      'Les demandes qui fidélisent : acné, taches, anti-âge, sensibilité.',
      "Transformer l'essai en habitude : suivi et rachat.",
    ],
  },
  {
    id: 17,
    jour: 'Mer',
    d: '2',
    mois: 'dec',
    date: 'mercredi 2 déc.',
    horaires: '15h – 18h',
    module: 'management',
    finalised: true,
    photo: null,
    title: 'Workshop 100 % pratique : piloter trésorerie & stocks',
    speaker: 'Dr Nabyl Bentayeb',
    accro: 'Objectif : repartir avec son propre outil de pilotage, prêt à l’emploi.',
    axes: [
      'Construire son tableau de bord de trésorerie et de stocks, en direct sur ordinateur.',
      'Piloter en temps réel : lire et anticiper ses flux (encaissements, décaissements, échéances).',
      'Les indicateurs clés à suivre chaque mois.',
      'Optimiser ses stocks et éviter l’argent qui dort dans les rayons.',
      'S’appuyer sur l’IA et les logiciels pour gagner du temps.',
      'Cas pratique : chacun repart avec ses outils personnalisés.',
    ],
    audience: 'pharmacien',
    promoPrice: 500,
    distance: true,
  },
  {
    id: 18,
    jour: 'Mer',
    d: '9',
    mois: 'dec',
    date: 'mercredi 9 déc.',
    horaires: '15h – 18h',
    module: 'management',
    finalised: true,
    postponed: true,
    photo: null,
    title: "S'installer en officine : créer, acheter ou reprendre",
    speaker: 'Dr Abderrahim Derraji',
    accro: 'Objectif : une feuille de route claire pour se lancer sereinement.',
    axes: [
      'Créer, acheter ou reprendre : quelle voie selon son profil.',
      'Évaluer une officine et son prix : les bons repères.',
      'Financement et montage du dossier bancaire.',
      'Étapes administratives et pièges à éviter.',
      'Réussir ses premiers mois d’exploitation.',
    ],
    audience: 'pharmacien',
    promoPrice: 300,
    distance: true,
  },
  {
    id: 19,
    jour: 'Jeu',
    d: '17',
    mois: 'dec',
    date: 'jeudi 17 déc.',
    horaires: '15h – 18h',
    module: 'management',
    finalised: true,
    photo: null,
    title: 'Sécuriser son officine face à un contrôle',
    speaker: 'Dr Abderrafia Hifdi',
    accro: 'Objectif : être prêt et protégé face à un éventuel contrôle.',
    axes: [
      'Calcul de la cotisation minimale : méthode et vérification.',
      'Les obligations déclaratives à ne pas manquer.',
      'Les pièces et justificatifs à tenir prêts.',
      'Les points de vigilance qui peuvent déclencher un contrôle.',
      'Bonnes pratiques pour sécuriser sa comptabilité au quotidien.',
    ],
    audience: 'pharmacien',
    promoPrice: 500,
    distance: true,
  },
  {
    id: 20,
    jour: 'Mer',
    d: '23',
    mois: 'dec',
    date: 'mercredi 23 déc.',
    horaires: '15h – 18h',
    module: 'pathologies',
    finalised: true,
    postponed: true,
    photo: null,
    title: "Analyse d'ordonnance en milieu hospitalier",
    speaker: 'Pr Amal Mrani Alaoui',
    accro: 'Objectif : sécuriser la lecture et la validation d’ordonnances complexes.',
    axes: [
      'Méthodologie d’analyse pharmaceutique d’une ordonnance hospitalière.',
      'Repérer interactions, contre-indications et erreurs de prescription.',
      'Adapter la posologie : insuffisance rénale ou hépatique, terrains particuliers.',
      'Cas cliniques hospitaliers commentés.',
      'L’intervention pharmaceutique : quand et comment agir.',
    ],
    audience: 'pharmacien',
    promoPrice: 500,
    distance: true,
  },
  {
    id: 21,
    jour: 'Sam',
    d: '5',
    mois: 'dec',
    date: 'samedi 5 déc.',
    horaires: '14h30 – 17h30',
    module: 'nutrition',
    finalised: true,
    photo: null,
    title: 'Compléments au comptoir : conseiller juste, en confiance',
    speaker: 'Dr Misk Mouri',
    accro: 'Objectif : conseiller le bon complément, en toute sécurité, et construire une cure cohérente.',
    axes: [
      'Comprendre le besoin réel du patient avec les bonnes questions.',
      'Les familles clés en pratique : fatigue, sommeil, immunité, micronutrition, phyto.',
      'Bien associer et éviter les erreurs courantes.',
      'Sécurité : interactions et patients à risque, expliquées simplement.',
      'Techniques de vente : argumenter une cure complète avec justesse.',
      'Cas pratiques de comptoir.',
    ],
    audience: 'collaborateur',
    promoPrice: 300,
    distance: true,
  },
  {
    id: 22,
    jour: 'Sam',
    d: '19',
    mois: 'dec',
    date: 'samedi 19 déc.',
    horaires: '14h30 – 17h30',
    module: 'pathologies',
    finalised: true,
    photo: null,
    title: 'Le réflexe hiver : bien conseiller face aux maladies ORL et respiratoires',
    speaker: 'Dr Saadia Skalli',
    accro: 'Objectif : un protocole de comptoir clair pour la saison la plus chargée de l’année.',
    axes: [
      'L’arbre de décision par plainte : toux, mal de gorge, rhume, état grippal (quoi conseiller, quoi associer).',
      'Les signaux d’alerte et quand orienter vers le médecin.',
      'Le réflexe « traitement + terrain » : soulager et renforcer les défenses.',
      'Les cas particuliers : enfant, femme enceinte, patient à risque.',
      'Techniques de vente : présenter un conseil complet et convaincre sans forcer.',
      'Cas pratiques de comptoir.',
    ],
    audience: 'collaborateur',
    promoPrice: 300,
    distance: true,
  },
  {
    id: 23,
    jour: 'Sam',
    d: '26',
    mois: 'dec',
    date: 'samedi 26 déc.',
    horaires: '14h30 – 17h30',
    module: 'dermo',
    finalised: true,
    photo: null,
    title: 'Conseil dermo au comptoir : bien orienter, choisir la bonne gamme',
    speaker: 'Dr Najla Boujaddaini',
    accro: 'Objectif : en quelques questions, orienter vers la bonne gamme et proposer une routine que le patient suivra vraiment.',
    axes: [
      'Reconnaître les situations les plus fréquentes : peau grasse et imperfections, taches, âge, peau sensible ou sèche.',
      'Vers quelle gamme orienter selon le besoin : le bon produit pour le bon patient.',
      'Construire une routine simple matin et soir, facile à suivre.',
      'Les erreurs et associations à éviter.',
      'Le réflexe solaire à chaque conseil.',
      'Techniques de vente : transformer le conseil en routine complète et fidéliser.',
      'Cas pratiques de comptoir.',
    ],
    audience: 'collaborateur',
    promoPrice: 300,
    distance: true,
  },
]

const SPEAKERS = [
  {
    name: 'Dr Misk Mouri',
    ini: 'MM',
    photo: '/intervenant/Photo_Misk_Mouri.jpg.jpeg',
    finalised: true,
    role: 'Nutrition · Microbiote',
    points: [
      'Docteure en pharmacie et docteure en nutrition-santé.',
      "Plus de 23 ans d'exercice en officine, titulaire de la Pharmacie Misk (Rabat).",
      "Certifiée en naturopathie ; expertise microbiote et micronutrition.",
      'Enseignante universitaire, conférencière et auteure de publications scientifiques.',
    ],
  },
  {
    name: 'Dr Saadia Skalli',
    ini: 'SS',
    photo: '/intervenant/Photo_Saadia_Skalli.png',
    finalised: true,
    role: 'Pharmacovigilance · Sécurité du médicament',
    points: [
      'Pharmacienne clinicienne, consultante et formatrice en pharmacovigilance.',
      'Parcours hospitalier de référence (Lyon, Grenoble, Montréal).',
      "Spécialiste de l'analyse pharmaceutique et de la sécurisation du médicament.",
      "Expertise sécurité du médicament pendant la grossesse et l'allaitement.",
    ],
  },
  {
    name: 'Dr Maha El Hadaj',
    ini: 'MH',
    photo: '/intervenant/Photo_Maha_El_Haddaj.jpg.jpeg',
    finalised: true,
    role: 'Relation client · Bien-être au comptoir',
    points: [
      "Pharmacienne d'officine diplômée de l'Université d'Alcalá de Henares (Madrid).",
      'Coach mentale certifiée (école APR Madelrieux, Bordeaux).',
      'Praticienne en thérapies brèves (hypnose, EFT, EMDR).',
      'Approche alliant rigueur scientifique et mieux-être au comptoir.',
    ],
  },
  {
    name: 'Dr Nabyl Bentayeb',
    ini: 'NB',
    photo: '/intervenant/Photo_Nabyl_Bentayeb.png',
    finalised: true,
    role: 'Data, santé digitale et IA',
    points: [
      "Titulaire de la Pharmacie Rita, fondateur de CureData.io (data science et IA).",
      'Créateur de PharmaDash, solution de pilotage pour les officines.',
      'MBA Health Data Science et Master en Marketing (HEC Montréal).',
      'Enseignant en santé digitale et IA.',
    ],
  },
  {
    name: 'Mr Zohair Kazmane',
    ini: 'ZK',
    photo: '/intervenant/Photo_Zohair_Kazmane.jpg.jpeg',
    finalised: true,
    role: 'Gestion et comptabilité officinale',
    points: [
      "Expert-comptable et commissaire aux comptes (Ordre des Experts-Comptables au Maroc).",
      "18 ans d'expérience internationale en audit et conseil financier et fiscal.",
      "Missions de commissariat aux comptes et accompagnement de fusions-acquisitions.",
      "Fondateur du cabinet ELIOS CONSEIL.",
    ],
  },
  {
    name: 'Pr Mohammed Mouhaoui',
    ini: 'PM',
    photo: '/intervenant/Photo_Mohammed_Mouhaoui.png',
    finalised: true,
    role: 'Urgences · Simulation en santé',
    points: [
      "Professeur en anesthésie-réanimation, chef des urgences du CHU de Casablanca.",
      "Président de Morocco Sim et de l'Arab Council for Simulation in Healthcare.",
      'Formateur en santé digitale.',
    ],
  },
  {
    name: 'Mr Marouane Zahir',
    ini: 'MZ',
    photo: '/intervenant/Photo_Marouane_Zahir.jpg.jpeg',
    finalised: true,
    role: 'Vente · Performance du comptoir',
    points: [
      "Directeur d'ANOVA PHARMA CONSULTING.",
      "Pharmacien formé en France et en Espagne, plus de 20 ans d'expérience en officine.",
      'Expérience de terrain variée : grandes villes, pharmacies de quartier, zones rurales.',
      'Accompagne les pharmacies : performance commerciale, expérience client et compétences des équipes.',
    ],
  },
  {
    name: 'Dr Najla Boujaddaini',
    ini: 'NB',
    photo: '/intervenant/Photo_Najla_Boujaddaini.jpg.jpeg',
    finalised: true,
    role: 'Dermocosmétique · Diagnostic de peau',
    points: [
      'Docteure en pharmacie et cosmétologue.',
      'Spécialiste du conseil dermocosmétique : peau, actifs et routines de soin.',
      'Créatrice de contenu en vulgarisation scientifique.',
      "Communication claire et fiable, au service d'un conseil qui fidélise.",
    ],
  },
  {
    name: 'Dr Salma Lyoubi Idrissi',
    ini: 'SL',
    photo: '/intervenant/salmalyoubi.jpeg',
    finalised: true,
    role: 'Phytothérapie · Médecines naturelles',
    points: [
      'Docteure en pharmacie et experte en nutraceutiques, phytothérapie et compléments alimentaires.',
    ],
  },
  {
    name: 'Dr Abderrafia Hifdi',
    ini: 'AH',
    photo: '/intervenant/hifdi.jpeg',
    finalised: true,
    role: 'Gestion officinale · Stocks et trésorerie',
    points: [
      "Pharmacien d'officine.",
      'Enseignant en gestion et comptabilité officinale à la FMPC-UM6SS.',
      "Consultant auprès de l'industrie pharmaceutique.",
    ],
  },
  {
    name: 'Mme Ikhlass Ferrane',
    ini: 'IF',
    photo: '/intervenant/ikhlass.jpeg',
    finalised: true,
    role: "Leadership · Management d'équipe",
    points: [
      'Auteure, experte en leadership, transformation humaine et dynamiques collectives.',
      'Fondatrice de PROGRESS Centre Maroc.',
      'Accompagne dirigeants, managers et collectifs : sciences comportementales, expérimentation et mise en action.',
    ],
  },
  {
    name: 'Pr Amal Mrani Alaoui',
    ini: 'AM',
    photo: '/intervenant/amalmrani.jpeg',
    finalised: true,
    role: 'Pharmacie clinique · Antibiorésistance',
    points: [
      'Professeure agrégée de pharmacie clinique (FMP Casablanca).',
      'Pharmacienne clinicienne au CHU Ibn Rochd.',
      'Vice-présidente du Moroccan College of Clinical Pharmacy (MCCP).',
      'Enseignante-chercheuse en innovation thérapeutique et IA en santé.',
    ],
  },
  {
    name: 'Dr Abderrahim Derraji',
    ini: 'AD',
    photo: '/intervenant/derraji.jpeg',
    finalised: true,
    role: 'Docteur en pharmacie · pharmacie.ma & medicament.ma',
    points: [
      'Docteur en pharmacie et initiateur des sites pharmacie.ma et medicament.ma.',
    ],
  },
]

const FAQ = [
  ['Puis-je ne prendre qu\u2019un seul atelier ?', "Oui. La formule à l'unité est faite pour ça. Pour les ateliers de décembre, les tarifs promotions sont déjà le prix final."],
  ['Présentiel ou distanciel ?', `Tous les ateliers sont hybrides : en présentiel, vous êtes sur place ${LOCATION_FULL} ; en distanciel, vous suivez la même séance à distance.`],
  ['Comment se passe le paiement ?', "Vous finalisez sur WhatsApp. Nous confirmons le montant et vous envoyons le RIB ; votre place est réservée dès réception du justificatif."],
  ['Y a-t-il une attestation ?', 'Oui, une attestation de participation est remise à l\u2019issue de chaque atelier.'],
  ['Où ont lieu les ateliers ?', "À l'Espace Le Carré d'Or, à Casablanca (à côté de la gare Casa Oasis), ou à distance."],
  ['Les packs sont-ils nominatifs ?', "Oui. Chaque inscription est nominative : le tarif dégressif s'applique selon le nombre d'ateliers que vous suivez vous-même, hors ateliers promotions de décembre."],
  ['Le tarif promotions est-il cumulable ?', "Non. C'est une seule promotion par article : le tarif promotions est le prix promotionnel final et ne se cumule ni avec les packs, ni avec un code promo (early bird, parrainage, fidélité)."],
  ['Les collaborateurs peuvent-ils participer ?', "Oui. Trois ateliers de décembre sont dédiés aux aides-pharmaciens, parapharmaciens et préparateurs, le samedi après-midi, de 14h30 à 17h30, en présentiel à Casablanca ou à distance."],
]

const AVIS = [
  {
    text: "Mes sincères remerciements aux organisateurs pour cet atelier très enrichissant, et une mention spéciale au Dr Misk Mouri pour son partage généreux de connaissances et la qualité de son enseignement. Les échanges étaient passionnants, le contenu pertinent et directement applicable à la pratique. Ce fut un réel plaisir d'y assister.",
    name: 'Dr Saida Farah',
    lieu: 'Pharmacie Ibn Sina · Beni Mellal',
    theme: 'Micronutrition',
  },
  {
    text: "Je tiens à vous remercier, ainsi que Dr Misk Mouri, pour la présentation d'aujourd'hui. C'était très intéressant et clair. Les informations et les conseils partagés sont très pertinents et nous seront certainement utiles dans notre pratique professionnelle.",
    name: 'Dr Saida Legdam',
    lieu: 'Pharmacie Oasis · Taroudant',
    theme: 'Micronutrition',
  },
  {
    text: "Un grand merci pour cette excellente formation, très enrichissante et très qualitative. Les informations acquises nous seront d'une grande utilité dans notre pratique professionnelle quotidienne. Bravo pour votre professionnalisme.",
    name: 'Dr Hind Fadil',
    lieu: 'Pharmacie Fadil · Casablanca',
    theme: 'Formation continue',
  },
  {
    text: "Je peux en toute honnêteté vous faire part de mon agréable expérience. Cette formation m'a été d'une grande utilité pour comprendre le back-office de l'officine. Mr Kazmane a fait preuve d'un grand professionnalisme et l'organisation était à la hauteur de l'événement.",
    name: 'Dr Rim Laraqui Houssaini',
    lieu: 'Pharmacie Romandie · Casablanca',
    theme: 'Gestion officinale',
  },
  {
    text: "Excellente formation, très bien montée, bravo ! Tout ce qu'il faut pour une excellente collaboration pharmacien et expert-comptable.",
    name: 'Dr Jalila Idoudre',
    lieu: 'Pharmacie Idoudre · Casablanca',
    theme: 'Gestion officinale',
  },
  {
    text: 'La formation de Mr Zohair Kazmane était parfaite. Merci beaucoup.',
    name: 'Dr Sofia Idoudre',
    lieu: 'Pharmacie Av. Mohammed Bouziane · Casablanca',
    theme: 'Gestion officinale',
  },
  {
    text: "J'ai pris plaisir à participer à l'atelier sur les interactions médicamenteuses. Merci à Dr Saadia Skalli pour la clarté du contenu et la fluidité de la transmission, et à Pharmacien Manager pour le choix du thème.",
    name: 'Dr Souleymane Traoré',
    lieu: 'Pharmacie Diahaba-Ra · Kita, Mali',
    theme: 'Interactions médicamenteuses',
  },
  {
    text: "Merci Dr Skalli, c'était très riche et apprenant, surtout pour nous les anciens : cela rafraîchit les connaissances.",
    name: 'Dr Bennouna Sentissi',
    lieu: 'Casablanca',
    theme: 'Interactions médicamenteuses',
  },
  {
    text: "J'ai été ravie d'assister à cet atelier. Je remercie Dr Bentayeb pour son éclairage édifiant sur l'importance du suivi des stocks et des rotations pour une meilleure gestion de nos officines. Je félicite également les organisateurs pour la réussite de ces ateliers et le choix judicieux des thématiques.",
    name: 'Dr Fadila Zemmama',
    lieu: 'Pharmacie Zahra · Ain Harrouda',
    theme: 'Data & gestion',
  },
  {
    text: "Merci au Dr Najla pour cet atelier « Diagnostic de peau », très intéressant et enrichissant. On en ressort avec des conseils pratiques, concrets et directement applicables au comptoir.",
    name: 'Dr Ghizlane Chana',
    lieu: 'Pharmacie Almelia · Rabat',
    theme: 'Dermocosmétique',
  },
  {
    text: "Merci aux organisateurs et à Dr Najla pour ce bel atelier. J'ai beaucoup appris et enrichi mes connaissances. Je repars avec des conseils précieux à mettre en pratique au quotidien à l'officine.",
    name: 'Dr Imane Slaouni',
    lieu: 'Pharmacie Ras El Ma · Fès',
    theme: 'Dermocosmétique',
  },
  {
    text: "Je tiens à vous remercier pour cette formation très enrichissante. J'ai beaucoup appris, et je remercie particulièrement M. Marouane pour ses précieux conseils.",
    name: 'Dr Wiam Kamari',
    lieu: 'Casablanca',
    theme: 'Relation client',
  },
]

const PHOTO_FILES = [
  'DSC02955.jpg.jpeg',
  'DSC02968.jpg.jpeg',
  'DSC02989.jpg.jpeg',
  'DSC03000.jpg.jpeg',
  'DSC03014.jpg.jpeg',
  'DSC03016.jpg.jpeg',
  'DSC03019.jpg.jpeg',
  'DSC03050.jpg.jpeg',
  'DSC03060.jpg.jpeg',
  '1.jpeg',
  '2.jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.12 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.12.jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.13 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.13 (2).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.13 (3).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.13 (4).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.13.jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.34 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.34 (2).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.34.jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35 (2).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35 (3).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35 (4).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35 (6).jpeg',
  'WhatsApp Image 2026-10-31 at 20.37.35.jpeg',
  'WhatsApp Image 2026-10-31 at 20.38.49 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.38.49.jpeg',
  'WhatsApp Image 2026-10-31 at 20.38.50 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.38.50.jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33 (1).jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33 (2).jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33 (3).jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33 (4).jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33 (5).jpeg',
  'WhatsApp Image 2026-10-31 at 20.40.33.jpeg',
]

const PHOTOS = PHOTO_FILES.map((file) => `/photos du formation/${file}`)

const TIERS = [
  { min: 6, label: 'Pack de 6', pres: 700, dist: 600 },
  { min: 3, label: 'Pack de 3', pres: 800, dist: 700 },
  { min: 0, label: "À l'unité", pres: 900, dist: 800 },
]

const TVA_RATE = 0.2
const PROMO_REF = 900

function findTier(n: number) {
  return TIERS.find((t) => n >= t.min)!
}

const PHILOSOPHIE = [
  ['Cas réels de comptoir', "On part de situations vécues à l'officine, pas de théorie.", 'FlaskConical', '/philosophie/comptoir.jpg'],
  ['Quiz et mises en situation', 'Vous participez et testez vos réflexes à distance.', 'Target', '/philosophie/quiz.png'],
  ['Interactif, en petit comité', 'Des échanges avec l\u2019expert et entre pairs.', 'Users', '/philosophie/interactif.png'],
  ['Fiche pratique offerte', 'Une synthèse à emporter à la fin de chaque atelier.', 'FileText', '/philosophie/fichepratique.png'],
  ['Présentiel & distanciel', `À l'Espace Le Carré d'Or, à côté de la gare Casa Oasis (Casablanca), ou à distance, au choix.`, 'Monitor', '/philosophie/presentieletadistance.png'],
  ['Attestation', 'Remise à l\u2019issue de chaque atelier.', 'Award', '/philosophie/attestation.png'],
] as const

const PHIL_ICONS: Record<string, React.ReactNode> = {
  FlaskConical: <FlaskConical size={20} strokeWidth={1.8} />,
  Target: <Target size={20} strokeWidth={1.8} />,
  Users: <Users size={20} strokeWidth={1.8} />,
  FileText: <FileText size={20} strokeWidth={1.8} />,
  Monitor: <Monitor size={20} strokeWidth={1.8} />,
  Award: <Award size={20} strokeWidth={1.8} />,
}

// ---------------------------------------------------------------------------
// Contexte panier
// ---------------------------------------------------------------------------

type Line = { workshopId: number; format: 'P' | 'D' }
type CartCtx = {
  lines: Line[]
  add: (id: number, format: 'P' | 'D') => void
  remove: (id: number) => void
  setFormat: (id: number, format: 'P' | 'D') => void
  clear: () => void
  count: number
}

const CartContext = createContext<CartCtx>({
  lines: [],
  add: () => {},
  remove: () => {},
  setFormat: () => {},
  clear: () => {},
  count: 0,
})

function unitPrice(n: number, format: 'P' | 'D') {
  const tier = findTier(n)
  return format === 'P' ? tier.pres : tier.dist
}

function workshopById(id: number) {
  return WORKSHOPS.find((w) => w.id === id)
}

function isPromoWorkshop(w: Workshop) {
  return typeof w.promoPrice === 'number'
}

function allowsDistance(w: Workshop) {
  return w.distance !== false
}

function eligibleCount(lines: Line[]) {
  return lines.filter((l) => {
    const w = workshopById(l.workshopId)
    return !!w && !isPromoWorkshop(w)
  }).length
}

function linePrice(line: Line, lines: Line[]) {
  const w = workshopById(line.workshopId)
  if (!w) return 0
  if (isPromoWorkshop(w)) return w.promoPrice!
  const tier = findTier(eligibleCount(lines) || 1)
  return line.format === 'P' ? tier.pres : tier.dist
}

function lineRefPrice(line: Line) {
  const w = workshopById(line.workshopId)
  if (w && isPromoWorkshop(w)) return PROMO_REF
  return unitPrice(0, line.format)
}

function cartTotal(lines: Line[]) {
  return lines.reduce((sum, line) => sum + linePrice(line, lines), 0)
}

function cartRef(lines: Line[]) {
  return lines.reduce((sum, line) => sum + lineRefPrice(line), 0)
}

function promoCount(lines: Line[]) {
  return lines.filter((l) => {
    const w = workshopById(l.workshopId)
    return !!w && isPromoWorkshop(w)
  }).length
}

function tierLabel(lines: Line[]) {
  const promos = promoCount(lines)
  const eligible = eligibleCount(lines)
  let base = 'Tarif à l\u2019unité'
  if (eligible >= 6) base = 'Pack de 6 appliqué (le plus avantageux)'
  else if (eligible >= 3) base = 'Pack de 3 appliqué'
  if (promos > 0 && eligible === 0) return 'Tarif promotions appliqué · non cumulable avec les autres offres'
  if (promos > 0) return `${base} · Promotions non cumulables sur les ateliers de décembre`
  return base
}

function useCart(): CartCtx {
  const ctx = useContext(CartContext)
  return ctx
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------

function ReReveal({ children, as: Tag = 'div', delay = 0, className = '' }: any) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let io: IntersectionObserver | null = null
    const show = () => setShown(true)

    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              show()
              io && io.unobserve(entry.target)
            }
          }),
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
      )
      io.observe(el)
      // Si l'élément est déjà visible à l'écran, le révéler immédiatement.
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) show()
    } else {
      show()
    }
    return () => {
      if (io) io.disconnect()
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ ['--d' as any]: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

function ModuleBadge({ id }: { id: string }) {
  const m = MODULES.find((x) => x.id === id)
  return <span className="tag">{m ? m.name : id}</span>
}

function Cursor() {
  const [hover, setHover] = useState(false)
  const dot = useRef<HTMLDivElement | null>(null)
  const ring = useRef<HTMLDivElement | null>(null)
  const [fine, setFine] = useState(false)
  const pos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const mq =
      window.matchMedia('(any-pointer: fine)').matches ||
      window.matchMedia('(pointer: fine)').matches
    setFine(mq)
  }, [])

  useEffect(() => {
    if (!fine) return
    let raf = 0
    const move = (e: MouseEvent) => {
      document.body.classList.add('has-mouse')
      pos.current = { x: e.clientX, y: e.clientY }
      if (dot.current) dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      const el = e.target as HTMLElement
      setHover(!!el.closest('a, button, [role="button"], .spk, .mod-card, input, textarea, .pillar, .ci, .hero-tag'))
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (ring.current) ring.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(${hover ? 1.6 : 1})`
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [fine, hover])

  if (!fine) return null
  return (
    <>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
      <div ref={ring} className={`cur-ring${hover ? ' grow' : ''}`} aria-hidden="true" />
    </>
  )
}



function SpeakerAvatar({ name, ini, photo, finalised }: { name: string; ini: string; photo: string | null; finalised: boolean }) {
  if (photo) {
    return (
      <div className={`av av-photo${finalised ? '' : ' av-tbd'}`}>
        <img src={photo} alt={name} loading="lazy" />
        {!finalised && <span className="av-note">à venir</span>}
      </div>
    )
  }
  return (
    <div className={`av${finalised ? '' : ' av-tbd'}`}>
      {ini}
      {!finalised && <span className="av-note">à venir</span>}
    </div>
  )
}

function AxesBlock({ w }: { w: Workshop }) {
  const [open, setOpen] = useState(false)
  if (w.finalised) {
    return (
      <>
        {w.accro && <div className="accro">{w.accro}</div>}
        {w.axes && (
          <>
            <button type="button" className="axes-toggle" onClick={() => setOpen(true)}>
              <ChevronDown size={15} /> Voir les axes
            </button>
            {open && (
              <div className="axes-pop">
                <div className="axes-pop-head">
                  <span className="axes-pop-title">Axes abordés</span>
                  <button
                    type="button"
                    className="axes-pop-close"
                    onClick={() => setOpen(false)}
                    aria-label="Fermer"
                  >
                    <X size={16} />
                  </button>
                </div>
                <ul className="axes">
                  {w.axes.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
                <button type="button" className="axes-pop-back" onClick={() => setOpen(false)}>
                  Fermer
                </button>
              </div>
            )}
          </>
        )}
      </>
    )
  }
  return (
    <span className="to-come">
      <span className="badge warn">Non finalisé · détail à venir</span>
    </span>
  )
}

function isWorkshopPast(w: { passed?: boolean; d: string; mois: string }) {
  if (typeof w.passed === 'boolean') return w.passed
  const monthMap: Record<string, number> = { oct: 9, nov: 10, dec: 11 }
  const monthIndex = monthMap[w.mois.toLowerCase()]
  if (monthIndex !== undefined) {
    const day = parseInt(w.d, 10)
    const workshopDate = new Date(2026, monthIndex, day, 23, 59, 59)
    const now = new Date()
    return now > workshopDate
  }
  return false
}

function workshopTimestamp(w: { d: string; mois: string }) {
  const monthMap: Record<string, number> = { oct: 9, nov: 10, dec: 11 }
  const monthIndex = monthMap[w.mois.toLowerCase()]
  return monthIndex === undefined ? Number.MAX_SAFE_INTEGER : new Date(2026, monthIndex, parseInt(w.d, 10)).getTime()
}

function isWorkshopBookable(w: { passed?: boolean; postponed?: boolean; d: string; mois: string }) {
  return !w.postponed && !isWorkshopPast(w)
}

function workshopHours(w: { horaires?: string; audience?: WorkshopAudience }) {
  if (w.horaires) return w.horaires
  return w.audience === 'collaborateur' ? '14h30 – 17h30' : '15h – 18h30'
}

function WorkshopCard({ w }: { w: Workshop }) {
  const cart = useCart()
  const line = cart.lines.find((l) => l.workshopId === w.id)
  const [sel, setSel] = useState<'P' | 'D'>(line ? line.format : 'P')
  const distance = allowsDistance(w)
  const format: 'P' | 'D' = distance ? (line ? line.format : sel) : 'P'
  const module = MODULES.find((m) => m.id === w.module)!
  const speakerPhoto = SPEAKERS.find((s) => s.name === w.speaker)?.photo ?? null
  const past = isWorkshopPast(w)
  const bookable = isWorkshopBookable(w)
  const promo = isPromoWorkshop(w)
  const pick = (f: 'P' | 'D') => {
    if (!bookable || !distance) return
    setSel(f)
    if (line) cart.setFormat(w.id, f)
  }

  return (
    <article className={`card ${line ? 'on' : ''} ${past ? 'past' : ''}`}>
      {w.photo ? (
        <div className="mod-banner">
          <img src={w.photo} alt={w.title} loading="lazy" />
        </div>
      ) : module.photo ? (
        <div className="mod-banner">
          <img src={module.photo} alt={module.name} loading="lazy" />
        </div>
      ) : (
        <div className="mod-banner placeholder">
          <span>{module.short}</span>
        </div>
      )}
      <div className="top">
        <div className="datebox">
          <b>{w.d}</b>
          <span>
            {w.jour} {w.mois}
          </span>
        </div>
        <div className="top-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
          {w.audience === 'collaborateur' && <span className="badge audience">Collaborateurs</span>}
          {w.postponed ? (
            <span className="badge warn">Reporté</span>
          ) : past ? (
            <span className="badge past-badge">Passé</span>
          ) : w.finalised ? (
            <ModuleBadge id={w.module} />
          ) : (
            <span className="badge warn">Non finalisé</span>
          )}
          {past && w.finalised && <ModuleBadge id={w.module} />}
        </div>
      </div>

      <Link to={`/module/${module.id}`} className="card-module">
        {module.name} <ChevronRight size={13} />
      </Link>
      <h3>{w.title}</h3>
      <div className="exp">
        {speakerPhoto ? (
          <img className="exp-photo" src={speakerPhoto} alt={w.speaker} loading="lazy" />
        ) : (
          <Users size={14} />
        )}
        {w.speaker}
      </div>
      <div className="loc">
        <MapPin size={13} /> <a href={LOCATION_MAPS} target="_blank" rel="noreferrer">{LOCATION_CARD}</a>
        {distance ? ' · ou à distance' : ' · présentiel uniquement'} · {workshopHours(w)}
      </div>

      {promo && (
        <div className="pf-price">
          <span className="pf-old">{PROMO_REF} DH</span>
          <span className="pf-now">{w.promoPrice} DH HT</span>
          <span className="pf-ttc">{Math.round(w.promoPrice! * (1 + TVA_RATE))} DH TTC</span>
          <span className="badge bf">Promotions</span>
        </div>
      )}

      <AxesBlock w={w} />

      <div className="row">
        {!bookable ? (
          <button
            className="add disabled"
            disabled
            aria-disabled="true"
            title={w.postponed ? 'Cet atelier est reporté et n’est plus réservable' : "Cet atelier est passé et n'est plus disponible"}
          >
            <Clock size={15} /> {w.postponed ? 'Reporté · Non dispo' : 'Passé · Non dispo'}
          </button>
        ) : (
          <>
            {distance ? (
              <div className="toggle">
                <button
                  className={format === 'P' ? 'on' : ''}
                  onClick={() => pick('P')}
                >
                  Présentiel
                </button>
                <button
                  className={format === 'D' ? 'on' : ''}
                  onClick={() => pick('D')}
                >
                  Distanciel
                </button>
              </div>
            ) : (
              <span className="format-note">Présentiel · Casablanca</span>
            )}
            <button
              className={`add ${line ? 'in' : ''}`}
              onClick={() => (line ? cart.remove(w.id) : cart.add(w.id, format))}
            >
              {line ? (
                <>
                  <Check size={15} /> Ajouté
                </>
              ) : (
                <>
                  <Plus size={15} /> Ajouter
                </>
              )}
            </button>
          </>
        )}
      </div>
    </article>
  )
}

// ---------------------------------------------------------------------------
// En-tête / pied de page
// ---------------------------------------------------------------------------

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function Header({
  onCartOpen,
  theme,
  onToggleTheme,
}: {
  onCartOpen: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const cart = useCart()
  const links = [
    ['/', 'Accueil'],
    ['/philosophie', 'Philosophie'],
    ['/modules', 'Modules'],
    ['/cycles', 'Nos cycles'],
    ['/programme', 'Programme'],
    ['/intervenants', 'Intervenants'],
    ['/avis', 'Avis & photos'],
    ['/tarifs', 'Tarifs'],
    ['/faq', 'FAQ'],
  ]

  return (
    <header className="nav">
      <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Passeport Formation Pharmaciens">
        <img src="/images/logo.png" alt="Passeport Formation Pharmaciens" className="brand-logo" />
      </Link>

      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([href, label]) => (
          <Link
            key={href}
            to={href}
            className={
              pathname === href ||
              pathname.startsWith(href + '/') ||
              (href === '/avis' && pathname === '/galerie')
                ? 'active'
                : ''
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="nav-actions">
          <Link to="/inscription" className="nav-cta">
            Réserver ma place <ArrowRight size={16} />
          </Link>
          <button
            className="theme-btn"
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            onClick={() => {
              setOpen(false)
              onToggleTheme()
            }}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="nav-cart"
            aria-label={`Ouvrir le panier (${cart.count} ateliers)`}
            onClick={() => {
              setOpen(false)
              onCartOpen()
            }}
          >
            <ShoppingBag size={17} />
            <b>{cart.count}</b>
          </button>
          <button
            className="menu-button"
            aria-label="Ouvrir le menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
  )
}

function MarqueeRow() {
  return (
    <span className="marquee-row">
      <span>FORMEZ-VOUS AUTREMENT</span>
      <span>·</span>
      <span>DES COMPÉTENCES QUI RESTENT</span>
      <span>·</span>
      <span>PRÉSENTIEL &amp; À DISTANCE</span>
      <span>·</span>
    </span>
  )
}

function TopMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <MarqueeRow key={k} />
        ))}
      </div>
    </div>
  )
}

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function LinkedInIcon({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div className="foot-brand">
          <Link to="/" className="brand" aria-label="Passeport Formation Pharmaciens">
            <img src="/images/logowhite.png" alt="Passeport Formation Pharmaciens" className="brand-logo" />
          </Link>
          <p>
            La formation continue des pharmaciens d'officine, en présentiel {LOCATION_FULL} et à
            distance.
          </p>
        </div>
        <div className="foot-col">
          <h4>Programme</h4>
          {MODULES.map((m) => (
            <Link key={m.id} to={`/module/${m.id}`}>
              {m.short}
            </Link>
          ))}
        </div>
        <div className="foot-col">
          <h4>Informations</h4>
          <Link to="/cycles">Nos cycles</Link>
          <Link to="/tarifs">Formules et tarifs</Link>
          <Link to="/avis">Avis & photos</Link>
          <Link to="/galerie">Galerie</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/inscription">S'inscrire</Link>
          <Link to="/intervenants">Intervenants</Link>
        </div>
        <div className="foot-col">
          <h4>Contact</h4>
          <a href={`https://wa.me/${AGENCY_WA}`}>
            <WhatsAppIcon size={14} /> +{AGENCY_WA.slice(0, 3)} {AGENCY_WA.slice(3, 5)} {AGENCY_WA.slice(5, 7)} {AGENCY_WA.slice(7, 9)} {AGENCY_WA.slice(9)}
          </a>
          <a href="https://instagram.com/lpmacademy" target="_blank" rel="noreferrer">
            <InstagramIcon size={14} /> @lpmacademy
          </a>
          <a href="https://www.linkedin.com/company/pharmacien-manager-academy/" target="_blank" rel="noreferrer">
            <LinkedInIcon size={14} /> Pharmacien Manager Académie
          </a>
          <span>
            <MapPin size={14} /> {LOCATION_CARD} · à côté de la gare Casa Oasis
          </span>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Passeport Formation · Pharmacien Manager</span>
        <span>Lpmacademie.com</span>
        <span className="easycom-logo">
          <img src="/images/easycom.png" alt="Agence Easycom" />
        </span>
      </div>
    </footer>
  )
}

// ---------------------------------------------------------------------------
// Sections de la page d'accueil
// ---------------------------------------------------------------------------

function Hero() {
  const next =
    [...WORKSHOPS].filter(isWorkshopBookable).sort((a, b) => workshopTimestamp(a) - workshopTimestamp(b))[0] ??
    WORKSHOPS[0]
  const module = MODULES.find((m) => m.id === next.module)!
  const featuredCycle = CYCLES.find((c) => c.statut === 'ouvert') ?? CYCLES[0]
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <Sparkles size={14} strokeWidth={1.6} />
          FORMATION CONTINUE · PHARMACIENS &amp; COLLABORATEURS
        </p>
        <Link to={`/cycle/${featuredCycle.id}`} className="hero-cycle-badge">
          <span className="hero-cycle-dot" aria-hidden="true" />
          <span className="hero-cycle-pill">Nouveau cycle</span>
          <span className="hero-cycle-text">{featuredCycle.short} — {featuredCycle.name}</span>
          <ArrowRight size={14} className="hero-cycle-arrow" />
        </Link>
        <h1>
          La formation continue des pharmaciens et des équipes officinales,{' '}
          <em>en présentiel à Casablanca et à distance.</em>
        </h1>
        <p className="hero-text">
          Les ateliers de décembre sont arrivés, avec les tarifs promotions. Des cas de comptoir
          concrets, des quiz, une pédagogie vivante et une attestation à la clé. Composez votre
          sélection et réservez en un message.
        </p>
        <Link to="/programme" className="hero-bf">
          <span className="hero-bf-pill">
            <Sparkles size={13} /> Promotions
          </span>
          <span className="hero-bf-copy">
            <b>Ateliers de décembre</b>
            <span>
              dès 300 DH HT <s>900 DH</s> · tarif spécial le 9 déc.
            </span>
          </span>
          <span className="hero-bf-go">
            <ArrowRight size={15} />
          </span>
        </Link>
        <div className="hero-actions">
          <Link to="/programme" className="button primary">
            Voir le programme de décembre <ArrowRight size={18} />
          </Link>
          <Link to="/philosophie" className="button primary">
            <Play size={15} fill="currentColor" /> Comment ça marche
          </Link>
        </div>
        <div className="hero-stripe">
          <span>
            <MapPin size={15} /> Présentiel à <a href={LOCATION_MAPS} target="_blank" rel="noreferrer"><b>{LOCATION_SHORT}, Casablanca</b></a>
          </span>
          <span>
            <Monitor size={15} /> À <b>distance</b> pour les deux publics
          </span>
          <span>
            <Clock size={15} /> <b>Dates et horaires selon les ateliers</b>
          </span>
        </div>

        <div className="hero-stats">
          <div className="hs-item">
            <Layers size={20} strokeWidth={1.8} />
            <div>
              <b>06</b>
              <span>modules de formation</span>
            </div>
          </div>
          <div className="hs-item">
            <BadgeCheck size={20} strokeWidth={1.8} />
            <div>
              <b>+10</b>
              <span>experts reconnus</span>
            </div>
          </div>
          <div className="hs-item">
            <BookOpen size={20} strokeWidth={1.8} />
            <div>
              <b>+80</b>
              <span>ateliers au catalogue</span>
            </div>
          </div>
          <div className="hs-item">
            <Award size={20} strokeWidth={1.8} />
            <div>
              <b>01</b>
              <span>attestation / atelier</span>
            </div>
          </div>
          <div className="hs-item">
            <Users size={20} strokeWidth={1.8} />
            <div>
              <span>en petit comité</span>
            </div>
          </div>
        </div>

        <div className="hero-tags">
          {MODULES.slice(0, 6).map((m) => (
            <Link key={m.id} to={`/module/${m.id}`} className="hero-tag">
              {m.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="hero-card-wrap">
        <div className="hero-card">
          <div className="hc-bar" aria-hidden="true" />
          <div className="hc-top">
            <span className="card-label">
              <CalendarRange size={14} /> Prochaine session
            </span>
            <span className="hc-fmt">Présentiel &amp; à distance</span>
          </div>
          <div className="hc-date">
            <span className="hc-bb">{next.d}</span>
            <span className="hc-bm">
              {next.jour}. {next.mois}
            </span>
          </div>
          <p className="hc-title">{next.title}</p>
          <div className="hc-who">
            <span className="dot" />
            {next.speaker} · {module.short}
          </div>
          <div className="hc-meta">
            <span>
              <MapPin size={13} /> Présentiel · {LOCATION_CARD}
              {allowsDistance(next) ? ' ou à distance' : ''}
            </span>
            <span>{workshopHours(next)}</span>
          </div>
          <Link to="/programme" className="card-link">
            Réserver ma place <ArrowRight size={15} />
          </Link>
        </div>
        {/* Photos de publicités masquées temporairement
        <div className="hero-ads">
          <a className="hero-ad" href={`https://wa.me/${AGENCY_WA}`} target="_blank" rel="noreferrer">
            <img src="/publicites/pub2.jpeg" alt="Réservez votre place au programme d'octobre" loading="lazy" />
          </a>
          <a className="hero-ad" href="https://instagram.com/lpmacademy" target="_blank" rel="noreferrer">
            <img src="/publicites/pub1.jpeg" alt="Suivez l'actualité sur Instagram" loading="lazy" />
          </a>
        </div>
        */}
      </div>
    </section>
  )
}

function Philosophie() {
  return (
    <section className="section philosophie" id="philosophie">
      <ReReveal>
        <p className="eyebrow">01 / Notre philosophie</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Des ateliers vivants, <span>pas des cours magistraux.</span>
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          On part de situations réelles, on fait participer, et on repart avec des réflexes
          applicables dès le lendemain.
        </p>
      </ReReveal>
      <div className="pillars">
        {PHILOSOPHIE.map(([t, d, icon, img], i) => (
          <ReReveal key={t} delay={i * 70} className="pillar">
            <div className="pillar-photo">
              <img src={img} alt={t} loading="lazy" />
            </div>
            <div className="pillar-ico">{PHIL_ICONS[icon as keyof typeof PHIL_ICONS]}</div>
            <h3>{t}</h3>
            <p>{d}</p>
          </ReReveal>
        ))}
      </div>
    </section>
  )
}

function ModulesSection() {
  return (
    <section className="section modules" id="modules">
      <ReReveal>
        <p className="eyebrow">02 / Le catalogue</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Les <span>6 modules</span> de formation.
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          Le catalogue est organisé en six modules, qui servent aussi de filtres. Cliquez un module
          pour ouvrir sa vue dédiée.
        </p>
      </ReReveal>
      <div className="mod-grid">
        {MODULES.map((m, i) => {
          const w = WORKSHOPS.filter((x) => x.module === m.id)
          return (
            <ReReveal key={m.id} delay={i * 50} className={`mod r-${['left', 'right', 'zoom'][i % 3]}`}>
              <Link to={`/module/${m.id}`} className="mod-link">
                <span className="mod-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
                <div className="mod-foot">
                  <span>
                    {w.length} atelier{w.length > 1 ? 's' : ''}
                  </span>
                  <span className="mod-go">
                    Explorer <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </ReReveal>
          )
        })}
      </div>
    </section>
  )
}

function Programme() {
  const [month, setMonth] = useState('all')
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [audience, setAudience] = useState<'pharmacien' | 'collaborateur'>('pharmacien')
  const PER = 9

  const matching = WORKSHOPS.filter((w) => month === 'all' || w.mois === month)
    .filter((w) => filter === 'all' || w.module === filter)
    .filter((w) => {
      const term = q.trim().toLowerCase()
      if (!term) return true
      return (
        w.title.toLowerCase().includes(term) ||
        w.speaker.toLowerCase().includes(term) ||
        w.date.toLowerCase().includes(term)
      )
    })
  const shown = [
    ...matching.filter((w) => !isWorkshopPast(w)).sort((a, b) => workshopTimestamp(a) - workshopTimestamp(b)),
    ...matching.filter(isWorkshopPast).sort((a, b) => workshopTimestamp(a) - workshopTimestamp(b)),
  ]
  const pages = Math.max(1, Math.ceil(shown.length / PER))
  const safePage = Math.min(page, pages)
  const current = shown.slice((safePage - 1) * PER, safePage * PER)

  const decPharmaciens = shown.filter((w) => w.audience !== 'collaborateur')
  const decCollaborateurs = shown.filter((w) => w.audience === 'collaborateur')
  const decMode = month === 'dec'

  const changeMonth = (m: string) => {
    setMonth(m)
    setPage(1)
  }

  const changeFilter = (f: string) => {
    setFilter(f)
    setPage(1)
  }

  const cardList = (list: Workshop[]) =>
    list.map((w, i) => (
      <ReReveal key={w.id} delay={Math.min(i * 40, 200)} className="card-slot">
        <WorkshopCard w={w} />
      </ReReveal>
    ))

  return (
    <section className="section programme" id="programme" style={{ background: 'var(--cloud)' }}>
      <ReReveal>
        <p className="eyebrow">03 / Le programme</p>
      </ReReveal>
      <ReReveal delay={60} className="filters month-tabs">
        {[
          ['all', 'Tous les programmes'],
          ['dec', 'Décembre'],
          ['nov', 'Novembre'],
          ['oct', 'Octobre'],
        ].map(([m, label]) => (
          <button
            key={m}
            className={`chip ${month === m ? 'on' : ''}`}
            onClick={() => changeMonth(m)}
          >
            {label}
          </button>
        ))}
      </ReReveal>
      <ReReveal delay={90}>
        <h2>
          {month === 'all' ? (
            <>Tous les <span>ateliers</span>.</>
          ) : month === 'oct' ? (
            <>Les <span>ateliers</span> d’octobre.</>
          ) : (
            <>Les <span>ateliers</span> de {month === 'dec' ? 'décembre' : 'novembre'}.</>
          )}
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          {month === 'dec'
            ? 'Deux parcours distincts : les ateliers pharmaciens et les ateliers collaborateurs d’officine.'
            : 'Retrouvez l’ensemble des ateliers du programme.'}
        </p>
      </ReReveal>

      {decMode && (
        <ReReveal delay={150} className="audience-switch">
          <button
            type="button"
            aria-pressed={audience === 'pharmacien'}
            className={`audience-tab ${audience === 'pharmacien' ? 'on' : ''}`}
            onClick={() => setAudience('pharmacien')}
          >
            <span className="at-top">
              <span className="at-label">Ateliers pharmaciens</span>
              <span className="at-count">{decPharmaciens.length}</span>
            </span>
            <span className="at-sub">Présentiel à Casablanca ou à distance · 15h – 18h</span>
          </button>
          <button
            type="button"
            aria-pressed={audience === 'collaborateur'}
            className={`audience-tab ${audience === 'collaborateur' ? 'on' : ''}`}
            onClick={() => setAudience('collaborateur')}
          >
            <span className="at-top">
              <span className="at-label">Ateliers collaborateurs</span>
              <span className="at-count">{decCollaborateurs.length}</span>
            </span>
            <span className="at-sub">Présentiel à Casablanca ou à distance · 14h30 – 17h30</span>
          </button>
        </ReReveal>
      )}

      <ReReveal delay={160} className="filters">
        <button className={`chip ${filter === 'all' ? 'on' : ''}`} onClick={() => changeFilter('all')}>
          Tous
        </button>
        {MODULES.map((m) => (
          <button
            key={m.id}
            className={`chip ${filter === m.id ? 'on' : ''}`}
            onClick={() => changeFilter(m.id)}
          >
            {m.name}
          </button>
        ))}
      </ReReveal>

      <ReReveal delay={200} className="prog-search">
        <Search size={17} />
        <input
          type="text"
          placeholder="Rechercher un atelier, un intervenant, une date…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setPage(1)
          }}
        />
      </ReReveal>

      {decMode ? (
        <div className="audience-groups">
          {audience === 'pharmacien' && decPharmaciens.length > 0 && (
            <div className="audience-group">
              <ReReveal className="audience-head">
                <div>
                  <span className="audience-kicker">Décembre · Public pharmacien</span>
                  <h3>Ateliers pharmaciens</h3>
                  <p className="audience-desc">
                    Présentiel à Casablanca ou à distance · 15h – 18h.
                  </p>
                </div>
                <span className="audience-count">
                  {decPharmaciens.length} atelier{decPharmaciens.length > 1 ? 's' : ''}
                </span>
              </ReReveal>
              <div className="cards">{cardList(decPharmaciens)}</div>
            </div>
          )}

          {audience === 'collaborateur' && decCollaborateurs.length > 0 && (
            <div className="audience-group audience-group-collab">
              <ReReveal className="audience-head">
                <div>
                  <span className="audience-kicker">Décembre · Public collaborateur</span>
                  <h3>Ateliers collaborateurs</h3>
                  <p className="audience-desc">
                    Présentiel à Casablanca ou à distance · 14h30 – 17h30.
                  </p>
                </div>
                <span className="audience-count">
                  {decCollaborateurs.length} atelier{decCollaborateurs.length > 1 ? 's' : ''}
                </span>
              </ReReveal>
              <div className="cards">{cardList(decCollaborateurs)}</div>
            </div>
          )}
        </div>
      ) : (
        <div className="cards">{cardList(current)}</div>
      )}

      {shown.length === 0 && <p className="prog-empty">Aucun atelier ne correspond à votre recherche.</p>}
      {decMode && shown.length > 0 && (audience === 'pharmacien' ? decPharmaciens : decCollaborateurs).length === 0 && (
        <p className="prog-empty">
          Aucun atelier ne correspond dans ce public.{' '}
          <button
            type="button"
            className="link-btn"
            onClick={() => setAudience(audience === 'pharmacien' ? 'collaborateur' : 'pharmacien')}
          >
            Voir les ateliers {audience === 'pharmacien' ? 'collaborateurs' : 'pharmaciens'}
          </button>
        </p>
      )}

      {!decMode && pages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={16} /> Précédent
          </button>
          <span className="page-info">
            Page {safePage} / {pages}
          </span>
          <button
            className="page-btn"
            disabled={safePage === pages}
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
          >
            Suivant <ChevronRight size={16} />
          </button>
        </div>
      )}
    </section>
  )
}

function Intervenants() {
  return (
    <section className="section intervenants" id="intervenants">
      <ReReveal>
        <p className="eyebrow">05 / Les intervenants</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Ceux qui <span>vous forment.</span>
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          Des experts reconnus.
        </p>
      </ReReveal>
      <div className="spk-grid">
        {SPEAKERS.map((s, i) => (
          <ReReveal key={s.name} delay={Math.min(i * 40, 200)} className={`spk r-${i % 2 ? 'right' : 'left'}`}>
            <span className="spk-idx">{String(i + 1).padStart(2, '0')}</span>
            <SpeakerAvatar name={s.name} ini={s.ini} photo={s.photo} finalised={s.finalised} />
            <div className="spk-body">
              <div className={`st ${s.finalised ? '' : 'warn'}`}>
                {s.finalised ? 'Intervenant' : 'Non finalisé · à modifier'}
              </div>
              <h3>{s.name}</h3>
              <ul>
                {s.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </div>
          </ReReveal>
        ))}
      </div>
    </section>
  )
}

function Tarifs() {
  return (
    <section className="pricing" id="tarifs">
      <div className="pricing-copy">
        <ReReveal delay={60}>
          <h2>
            Tarifs, packs <i>et promotions.</i>
          </h2>
        </ReReveal>
        <ReReveal delay={120}>
          <p>
            Les ateliers de décembre sont aux tarifs promotions : le prix promotionnel est déjà
            final. Les formules dégressives ci-dessous s'appliquent aux autres ateliers ; le
            distanciel retire 100 DH par atelier à chaque palier. Chaque inscription est nominative
            (un seul participant).
          </p>
        </ReReveal>
      </div>
      <ReReveal className="bf-banner">
        <div className="bf-head">
          <span className="badge bf">Promotions</span>
          <span className="bf-title">Ateliers de décembre</span>
        </div>
        <div className="bf-grid">
          <div className="bf-item">
            <span>Pharmaciens</span>
            <div>
              <s>900 DH</s>
              <b>500 DH HT</b>
              <small>600 DH TTC</small>
            </div>
          </div>
          <div className="bf-item">
            <span>Atelier « S'installer en officine » · 9 déc.</span>
            <div>
              <s>900 DH</s>
              <b>300 DH HT</b>
              <small>360 DH TTC</small>
            </div>
          </div>
          <div className="bf-item">
            <span>Collaborateurs</span>
            <div>
              <s>900 DH</s>
              <b>300 DH HT</b>
              <small>360 DH TTC</small>
            </div>
          </div>
        </div>
        <p className="bf-note">
          Une seule promotion par article : le tarif promotions n'est pas cumulable avec les packs
          ni avec aucun code promo.
        </p>
      </ReReveal>
      <div className="price-stack">
        {[
          ['À l\u2019unité', 900, 800, '1 à 2 ateliers'],
          ['Pack de 3', 800, 700, 'dès 3 ateliers'],
        ].map(([label, pres, dist, cond], i) => (
          <ReReveal key={label as string} className="price-card">
            <span className="pc-num">0{i + 1}</span>
            <h3>{label}</h3>
            <div className="price">
              <strong>{pres} DH</strong> <span>en présentiel</span>
            </div>
            <div className="dist">{dist} DH en distanciel</div>
            <div className="cond">{cond}</div>
          </ReReveal>
        ))}
        <ReReveal className="price-card best">
          <span className="pc-num">03</span>
          <div className="rib">Le plus choisi</div>
          <h3>Pack de 6</h3>
          <div className="price">
            <strong>700 DH</strong> <span>en présentiel</span>
          </div>
          <div className="dist">600 DH en distanciel</div>
          <div className="cond">dès 6 ateliers · le plus avantageux</div>
          <Link to="/inscription" className="price-cta">
            Je choisis ce pack <ArrowRight size={16} />
          </Link>
        </ReReveal>
      </div>
    </section>
  )
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="section faq" id="faq">
      <div className="faq-head">
        <ReReveal>
          <p className="eyebrow">07 / Vos questions</p>
        </ReReveal>
        <ReReveal delay={60}>
          <h2>
            On vous <span>éclaire.</span>
          </h2>
        </ReReveal>
      </div>
      <div className="faq-list">
        {FAQ.map(([q, a], i) => (
          <ReReveal key={q} delay={i * 40} className="faq-item">
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="faq-q">
                <span className="faq-n">0{i + 1}</span>
                <span>{q}</span>
              </span>
              {open === i ? <X size={18} /> : <ChevronDown size={18} />}
            </button>
            <div className={`faq-a ${open === i ? 'open' : ''}`}>
              <p>{a}</p>
            </div>
          </ReReveal>
        ))}
      </div>
    </section>
  )
}

function avisInitials(name: string) {
  return name
    .replace(/^(Dr|Pr|Mme|M\.)\s+/, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function AvisSection({ all = false }: { all?: boolean }) {
  const items = all ? AVIS : AVIS.slice(0, 6)
  return (
    <section className="section avis" id="avis">
      <ReReveal>
        <p className="eyebrow">04 / Avis participants</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Ils ont <span>vécu les ateliers.</span>
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          Des retours authentiques de pharmaciens qui ont participé aux ateliers d'octobre et novembre 2026.
        </p>
      </ReReveal>
      <div className="avis-grid">
        {items.map((a, i) => (
          <ReReveal key={a.name} delay={Math.min(i * 50, 250)} className="avis-card">
            <Quote className="avis-quote" size={30} strokeWidth={1.4} />
            <div className="avis-stars" aria-label="5 étoiles sur 5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p>{a.text}</p>
            <span className="avis-theme">{a.theme}</span>
            <div className="avis-who">
              <span className="avis-ini">{avisInitials(a.name)}</span>
              <div>
                <b>{a.name}</b>
                <span>{a.lieu}</span>
              </div>
            </div>
          </ReReveal>
        ))}
      </div>
      <ReReveal delay={160} className="avis-actions">
        {!all && (
          <Link to="/avis" className="avis-more">
            Lire les {AVIS.length} avis <ArrowRight size={15} />
          </Link>
        )}
        {all && (
          <Link to="/programme" className="avis-more">
            Découvrir le programme <ArrowRight size={15} />
          </Link>
        )}
      </ReReveal>
    </section>
  )
}

function Galerie({ all = false }: { all?: boolean }) {
  const photos = all ? PHOTOS : PHOTOS.slice(0, 6)
  const [idx, setIdx] = useState<number | null>(null)

  const step = (dir: number) =>
    setIdx((current) =>
      current === null ? current : (current + dir + photos.length) % photos.length,
    )

  useEffect(() => {
    if (idx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIdx(null)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [idx, photos.length])

  return (
    <section className="section galerie" id="galerie">
      <ReReveal>
        <p className="eyebrow">06 / La galerie</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Nos ateliers, <span>en images.</span>
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          Ambiance, échanges et moments de partage : découvrez la vie des ateliers Passeport
          Formation.
        </p>
      </ReReveal>
      <div className="gal-grid">
        {photos.map((src, i) => (
          <ReReveal key={src} delay={Math.min(i * 40, 220)} className="gal-item">
            <button
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Agrandir la photo ${i + 1}`}
            >
              <img src={src} alt={`Atelier Passeport Formation — photo ${i + 1}`} loading="lazy" />
              <span className="gal-zoom">
                <Images size={14} /> Agrandir
              </span>
            </button>
          </ReReveal>
        ))}
      </div>
      <ReReveal delay={160} className="avis-actions">
        {!all ? (
          <Link to="/galerie" className="avis-more">
            Voir les {PHOTOS.length} photos <ArrowRight size={15} />
          </Link>
        ) : (
          <Link to="/programme" className="avis-more">
            Rejoindre un atelier <ArrowRight size={15} />
          </Link>
        )}
      </ReReveal>

      {idx !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo de formation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIdx(null)
          }}
        >
          <button className="lb-close" onClick={() => setIdx(null)} aria-label="Fermer">
            <X size={22} />
          </button>
          <button className="lb-nav prev" onClick={() => step(-1)} aria-label="Photo précédente">
            <ChevronLeft size={28} />
          </button>
          <div className="lb-shell">
            <img src={photos[idx]} alt={`Atelier Passeport Formation — photo ${idx + 1}`} />
            <span className="lb-count">
              {idx + 1} / {photos.length}
            </span>
          </div>
          <button className="lb-nav next" onClick={() => step(1)} aria-label="Photo suivante">
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  )
}

// ---------------------------------------------------------------------------
// Vue module dédiée
// ---------------------------------------------------------------------------

function ModuleView() {
  const { id } = useParams()
  const module = MODULES.find((m) => m.id === id)
  const cart = useCart()
  const navigate = useNavigate()

  if (!module) {
    return (
      <section className="section page">
        <h2>Module introuvable</h2>
        <Link className="button primary" to="/">
          Retour à l'accueil
        </Link>
      </section>
    )
  }

  const current = WORKSHOPS
    .filter((w) => w.module === module.id && w.finalised)
    .sort((a, b) => workshopTimestamp(a) - workshopTimestamp(b))
  const available = current.filter(isWorkshopBookable)
  const addAll = () => {
    available.forEach((w) => {
      if (!cart.lines.find((l) => l.workshopId === w.id)) cart.add(w.id, 'P')
    })
    navigate('/inscription')
  }

  const idx = String(MODULES.indexOf(module) + 1).padStart(2, '0')

  return (
    <section className="module-view">
      <div className="mv-top">
        <p className="eyebrow">Module {idx} / 06</p>
        <Link to="/" className="back oc-back">
          <ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> Retour à l'accueil
        </Link>
      </div>
      <div className="mv-head">
        <h1>{module.name}</h1>
        <p className="lead">{module.desc}</p>
        {available.length > 0 && (
          <button className="button primary" onClick={addAll}>
            <Plus size={17} /> Réserver les {available.length} atelier{available.length > 1 ? 's' : ''} disponible{available.length > 1 ? 's' : ''}
          </button>
        )}
      </div>

      <div className="mv-body">
        <div className="mv-block">
          <h2>Les <span>ateliers</span></h2>
          {current.length ? (
            <div className="cards">
              {current.map((w, i) => (
                <ReReveal key={w.id} delay={i * 40} className="card-slot">
                  <WorkshopCard w={w} />
                </ReReveal>
              ))}
            </div>
          ) : (
            <p className="empty">Aucune session programmée pour le moment.</p>
          )}
        </div>

        <div className="mv-block">
          <h2>À <span>venir</span></h2>
          <p className="empty">
            D'autres thématiques de ce module seront bientôt programmées. Manifestez votre
            intérêt : on vous prévient dès qu'une session s'ouvre.
          </p>
          <a
            className="button primary"
            href={`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(
              `Bonjour, je souhaite être informé(e) des prochaines sessions du module « ${module.name} ».`,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> Manifester mon intérêt
          </a>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Cycles
// ---------------------------------------------------------------------------

function CycleStatusBadge({ status }: { status: Cycle['statut'] }) {
  if (status === 'ouvert') return <span className="cyc-badge open">Inscriptions ouvertes</span>
  if (status === 'bientot') return <span className="cyc-badge soon">Bientôt</span>
  return <span className="cyc-badge draft">Brouillon</span>
}

function CyclesSection({ preview = false }: { preview?: boolean }) {
  const all = CYCLES.filter((c) => c.statut !== 'brouillon')
  const featured = all.find((c) => c.statut === 'ouvert')
  const rest = all.filter((c) => c.id !== featured?.id)
  const items = preview ? rest.slice(0, 4) : rest
  return (
    <section className="section cycles" id="cycles">
      <ReReveal>
        <p className="eyebrow">Nos cycles</p>
      </ReReveal>
      <ReReveal delay={60}>
        <h2>
          Des parcours complets, <span>pas seulement des ateliers.</span>
        </h2>
      </ReReveal>
      <ReReveal delay={120}>
        <p className="lead">
          Des cycles thématiques, distincts des ateliers mensuels à la carte. Retrouvez nos cycles
          ouverts aux inscriptions, en présentiel à Casablanca et à distance.
        </p>
      </ReReveal>

      {featured && (
        <ReReveal className="cyc-featured">
          <div className="cyc-featured-copy">
            <div className="cyc-card-top">
              <span className="cyc-cat">{featured.category}</span>
              <CycleStatusBadge status={featured.statut} />
            </div>
            <p className="cyc-kicker">Le cycle ouvert</p>
            <h3>{featured.name}</h3>
            <p className="cyc-desc">{featured.heroSubtitle}</p>
            <div className="cyc-meta cyc-meta-row">
              <span><Users size={14} /> {featured.public}</span>
              <span><MapPin size={14} /> {featured.formatLine}</span>
            </div>
            <div className="cyc-card-actions">
              <Link to={`/cycle/${featured.id}`} className="button primary">
                Voir le cycle <ArrowRight size={16} />
              </Link>
              <a className="button ghost-dark" href={`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(`Bonjour, je souhaite réserver ma place pour le cycle « ${featured.name} » (Casablanca).`)}`} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> Réserver sur WhatsApp
              </a>
            </div>
          </div>
          {featured.affiche && (
            <Link to={`/cycle/${featured.id}`} className="cyc-featured-media" aria-label={`Voir ${featured.name}`}>
              <img src={featured.affiche} alt={featured.afficheAlt || featured.name} loading="lazy" />
            </Link>
          )}
        </ReReveal>
      )}

      <div className="cyc-grid">
        {items.map((c, i) => (
          <ReReveal key={c.id} delay={i * 60} className="cyc-card">
            <div className="cyc-card-top">
              <span className="cyc-cat">{c.category}</span>
              <CycleStatusBadge status={c.statut} />
            </div>
            <h3>{c.name}</h3>
            <div className="cyc-meta">
              <span>{c.public}</span>
              <span className="cyc-fmt">{c.formatLine}</span>
            </div>
            <p className="cyc-desc">{c.description}</p>
            <div className="cyc-card-actions">
              {c.statut === 'ouvert' ? (
                <Link to={`/cycle/${c.id}`} className="button primary small">
                  Voir le cycle <ArrowRight size={14} />
                </Link>
              ) : (
                <Link to={`/cycle/${c.id}#prevenir`} className="button primary small ghost-cyc">
                  Me prévenir
                </Link>
              )}
              <Link to={`/cycle/${c.id}`} className="cyc-link">
                Voir le détail <ArrowRight size={14} />
              </Link>
            </div>
          </ReReveal>
        ))}
      </div>
      {preview && (
        <ReReveal delay={160} className="avis-actions">
          <Link to="/cycles" className="avis-more">
            Voir tous les cycles <ArrowRight size={15} />
          </Link>
        </ReReveal>
      )}
    </section>
  )
}

function LeadForm({
  source,
  options,
  defaultValue,
}: {
  source: string
  options: string[]
  defaultValue?: string
}) {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    tel: '',
    email: '',
    etablissement: '',
    interet: defaultValue || options[0] || '',
  })
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value })

  const missing = () => {
    const m: string[] = []
    if (!form.nom.trim()) m.push('Nom')
    if (!form.prenom.trim()) m.push('Prénom')
    if (!form.tel.trim()) m.push('Téléphone')
    if (!form.email.trim()) m.push('E-mail')
    if (!form.etablissement.trim()) m.push('Pharmacie / établissement')
    return m
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (missing().length) return
    if (APPS_SCRIPT_URL.startsWith('COLLER_ICI')) {
      const msg = [
        "Bonjour, je souhaite être prévenu(e) de l'ouverture d'un cycle.",
        '',
        `Nom et prénom : ${form.prenom} ${form.nom}`,
        `Téléphone : ${form.tel}`,
        `E-mail : ${form.email}`,
        `Pharmacie / établissement : ${form.etablissement}`,
        `Cycle / ville d'intérêt : ${form.interet}`,
      ].join('\n')
      window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`, '_blank')
      setStatus('ok')
      return
    }
    try {
      setStatus('sending')
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type: 'lead',
          ...form,
          source,
        }),
      })
      const json = await res.json().catch(() => null)
      if (json && json.ok) {
        setStatus('ok')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div className="lead-ok">
        <div className="lead-ok-ico"><Check size={22} /></div>
        <h3>Merci, c'est noté.</h3>
        <p>Nous vous contacterons dès l'ouverture. Votre intérêt est bien enregistré.</p>
      </div>
    )
  }

  const miss = tried ? missing() : []
  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label>
          <span>Nom</span>
          <input placeholder="Votre nom" value={form.nom} onChange={set('nom')} className={tried && !form.nom.trim() ? 'err' : ''} />
        </label>
        <label>
          <span>Prénom</span>
          <input placeholder="Votre prénom" value={form.prenom} onChange={set('prenom')} className={tried && !form.prenom.trim() ? 'err' : ''} />
        </label>
      </div>
      <div className="field-row">
        <label>
          <span>Téléphone</span>
          <input placeholder="06 XX XX XX XX" value={form.tel} onChange={set('tel')} className={tried && !form.tel.trim() ? 'err' : ''} />
        </label>
        <label>
          <span>E-mail</span>
          <input type="email" placeholder="exemple@pharmacie.ma" value={form.email} onChange={set('email')} className={tried && !form.email.trim() ? 'err' : ''} />
        </label>
      </div>
      <label>
        <span>Pharmacie / établissement</span>
        <input placeholder="Nom de votre officine ou établissement" value={form.etablissement} onChange={set('etablissement')} className={tried && !form.etablissement.trim() ? 'err' : ''} />
      </label>
      <label>
        <span>Cycle / ville d'intérêt</span>
        <select value={form.interet} onChange={set('interet')} className="lead-select">
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      {miss.length > 0 && <p className="form-err">Merci de renseigner : {miss.join(', ')}.</p>}
      {status === 'error' && <p className="form-err">L'enregistrement a échoué. Réessayez ou contactez-nous sur WhatsApp.</p>}
      <button className="button primary full" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours…' : "Me prévenir"} <ArrowRight size={16} />
      </button>
      <p className="lead-legal">Vos coordonnées ne servent qu\'à vous prévenir de l\'ouverture.</p>
    </form>
  )
}

function ReserveCityModal({
  cycle,
  city,
  onClose,
}: {
  cycle: Cycle
  city: string
  onClose: () => void
}) {
  const [form, setForm] = useState({ nom: '', prenom: '', tel: '', email: '', etablissement: '', facture: 'non', ice: '' })
  const [tried, setTried] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value })

  const missing = () => {
    const m: string[] = []
    if (!form.prenom.trim()) m.push('Prénom')
    if (!form.nom.trim()) m.push('Nom')
    if (!form.tel.trim()) m.push('Téléphone')
    if (!form.etablissement.trim()) m.push('Pharmacie / établissement')
    if (form.facture === 'oui' && !form.ice.trim()) m.push('ICE')
    return m
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (missing().length) return
    const msg = [
      `Bonjour, je souhaite réserver ma place pour le cycle « ${cycle.name} »${cycle.byCity ? ` à ${city}` : ''}.`,
      '',
      `Prénom et nom : ${form.prenom} ${form.nom}`,
      `Téléphone : ${form.tel}`,
      form.email.trim() ? `E-mail : ${form.email}` : '',
      `Pharmacie / établissement : ${form.etablissement}`,
      `Facture : ${form.facture === 'oui' ? 'Oui' : 'Non'}`,
      form.facture === 'oui' && form.ice.trim() ? `ICE : ${form.ice}` : '',
      '',
      'Merci de me confirmer les modalités.',
    ]
      .filter((l) => l !== '')
      .join('\n')
    window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`, '_blank')
    onClose()
  }

  const miss = tried ? missing() : []
  return (
    <div className="cyc-modal-overlay" onClick={onClose}>
      <div
        className="cyc-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cyc-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cyc-modal-head">
          <div>
            <p className="eyebrow">Réservation · {cycle.short}</p>
            <h3 id="cyc-modal-title">{cycle.byCity ? `Réserver à ${city}` : 'Réserver ma place'}</h3>
          </div>
          <button className="cyc-modal-close" onClick={onClose} aria-label="Fermer">
            <X size={18} />
          </button>
        </div>
        <form className="lead-form" onSubmit={submit} noValidate>
          <div className="field-row">
            <label>
              <span>Prénom</span>
              <input placeholder="Votre prénom" value={form.prenom} onChange={set('prenom')} className={tried && !form.prenom.trim() ? 'err' : ''} />
            </label>
            <label>
              <span>Nom</span>
              <input placeholder="Votre nom" value={form.nom} onChange={set('nom')} className={tried && !form.nom.trim() ? 'err' : ''} />
            </label>
          </div>
          <div className="field-row">
            <label>
              <span>Téléphone</span>
              <input placeholder="06 XX XX XX XX" value={form.tel} onChange={set('tel')} className={tried && !form.tel.trim() ? 'err' : ''} />
            </label>
            <label>
              <span>E-mail (facultatif)</span>
              <input type="email" placeholder="exemple@pharmacie.ma" value={form.email} onChange={set('email')} />
            </label>
          </div>
          <label>
            <span>Pharmacie / établissement</span>
            <input placeholder="Nom de votre officine ou établissement" value={form.etablissement} onChange={set('etablissement')} className={tried && !form.etablissement.trim() ? 'err' : ''} />
          </label>
          <div className="field-row">
            <label>
              <span>Facture</span>
              <select value={form.facture} onChange={set('facture')}>
                <option value="non">Non</option>
                <option value="oui">Oui</option>
              </select>
            </label>
            <label>
              <span>ICE {form.facture === 'oui' ? '' : '(facultatif)'}</span>
              <input placeholder="ICE" value={form.ice} onChange={set('ice')} className={tried && form.facture === 'oui' && !form.ice.trim() ? 'err' : ''} />
            </label>
          </div>
          {miss.length > 0 && <p className="form-err">Merci de renseigner : {miss.join(', ')}.</p>}
          <button className="button primary full" type="submit">
            Envoyer sur WhatsApp <ArrowRight size={16} />
          </button>
          <p className="lead-legal">
            Votre message s'ouvrira prérempli dans WhatsApp ; vous pourrez le vérifier avant l'envoi.
          </p>
        </form>
      </div>
    </div>
  )
}

function CycleDetail() {
  const { id } = useParams()
  const cycle = getCycle(id)
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace('#', ''))
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    }
  }, [location.hash, id])

  const leadOptions = cycle
    ? cycle.byCity
      ? [
          ...(cycle.cities || []).filter((c) => c.statut === 'bientot').map((c) => `${cycle.short}  — ${c.nom}`),
          `${cycle.short}  — Toutes les villes`,
        ]
      : [cycle.name, ...CYCLES.filter((c) => c.id !== cycle.id && c.statut !== 'brouillon').map((c) => c.name), 'Peu importe / tous']
    : []

  const defaultLead = cycle
    ? new URLSearchParams(location.search).get('interet') ||
      (cycle.statut === 'bientot' ? cycle.name : leadOptions[0])
    : ''
  const [leadInterest, setLeadInterest] = useState(defaultLead)
  const [activeSection, setActiveSection] = useState('')
  const [reserveCity, setReserveCity] = useState<string | null>(null)

  useEffect(() => { setLeadInterest(defaultLead) }, [defaultLead, id])

  useEffect(() => {
    if (!cycle) return
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.cycle-detail [id]'))
    if (!nodes.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (first) setActiveSection(first.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    nodes.forEach((n) => obs.observe(n))
    return () => obs.disconnect()
  }, [cycle])

  if (!cycle) {
    return (
      <section className="section page">
        <h2>Cycle introuvable</h2>
        <Link className="button primary" to="/cycles">Voir les cycles</Link>
      </section>
    )
  }

  const cycleSections: { id: string; label: string }[] = []
  if (cycle.sessions.length > 0) cycleSections.push({ id: 'programme-cycle', label: 'Le programme' })
  if (cycle.byCity && cycle.cities) cycleSections.push({ id: 'villes', label: 'Les villes' })
  if (cycle.price) cycleSections.push({ id: 'tarif-cycle', label: 'Tarif' })
  if (cycle.trainers && cycle.trainers.length > 0) cycleSections.push({ id: 'formateurs-cycle', label: 'Formateurs' })
  cycleSections.push({ id: 'prevenir', label: 'Me prévenir' })

  const goSection = (sid: string) => {
    const el = document.getElementById(sid)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el.classList.remove('cyc-flash')
    void el.offsetWidth
    el.classList.add('cyc-flash')
    window.setTimeout(() => el.classList.remove('cyc-flash'), 1200)
  }


  const openCity = cycle?.cities?.find((c) => c.statut === 'ouvert')?.nom || 'Casablanca'

  return (
    <section className="cycle-detail">
      <div className="mv-top">
        <p className="eyebrow">Cycle · {cycle.category}</p>
        <Link to="/cycles" className="back oc-back">
          <ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> Tous les cycles
        </Link>
      </div>

      <nav className="cyc-subnav" aria-label="Sections du cycle">
        {cycleSections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={activeSection === sec.id ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goSection(sec.id)
            }}
          >
            {sec.label}
          </a>
        ))}
      </nav>

      <div className={`cycle-hero ${cycle.affiche ? 'has-affiche' : ''}`}>
        <div className="cycle-hero-copy">
          <div className="cycle-hero-badges">
            <CycleStatusBadge status={cycle.statut} />
            {cycle.id === 'bpo' && <span className="cyc-badge ref"><BadgeCheck size={13} /> 100 % en référence à la ligne directrice AMMPS</span>}
          </div>
          <h1>
            {cycle.name.split('(')[0].trim()}
            {cycle.name.includes('(') && <span className="cyc-h1-sub"> ({cycle.name.split('(')[1]}</span>}
          </h1>
          <p className="lead">{cycle.heroSubtitle}</p>
          <div className="cycle-hero-meta">
            <span><Users size={15} /> {cycle.public}</span>
            <span><MapPin size={15} /> {cycle.formatLine}</span>
          </div>
          <div className="hero-actions">
            {cycle.statut === 'ouvert' ? (
              cycle.byCity ? (
                <a className="button primary" href="#villes" onClick={(e) => { e.preventDefault(); goSection('villes') }}>
                  Voir les villes &amp; s'inscrire <ArrowRight size={16} />
                </a>
              ) : (
                <button className="button primary" onClick={() => setReserveCity('Casablanca / à distance')}>
                  Réserver ma place <ArrowRight size={16} />
                </button>
              )
            ) : (
              <a className="button primary" href="#prevenir" onClick={(e) => { e.preventDefault(); goSection('prevenir') }}>
                Me prévenir <ArrowRight size={16} />
              </a>
            )}
            {cycle.sessions.length > 0 && (
              <a className="button ghost-dark" href="#programme-cycle" onClick={(e) => { e.preventDefault(); goSection('programme-cycle') }}>
                Le programme
              </a>
            )}
            {cycle.brochure && (
              <a className="button ghost-dark" href={cycle.brochure} target="_blank" rel="noreferrer">
                <FileText size={16} /> Brochure PDF
              </a>
            )}
          </div>
        </div>
        {cycle.affiche && (
          <div className="cycle-hero-affiche">
            <div className="affiche-frame">
              <img src={cycle.affiche} alt={cycle.afficheAlt || cycle.name} loading="eager" />
            </div>
          </div>
        )}
      </div>

      {cycle.id === 'bpo' && cycle.sessions.length > 0 && (
      <ReReveal>
      <div className="cycle-how">
        <div className="cycle-how-card">
          <span className="tag">Pharmaciens · présentiel</span>
          <h3>3 séances de 3h30</h3>
          <p>À Casablanca pour la 1re ville, 15h00 à 18h30. Cas réels, jeu de rôle, inspection simulée.</p>
        </div>
        <div className="cycle-how-card alt">
          <span className="tag alt">Collaborateurs · à distance</span>
          <h3>2 webinaires de 2h</h3>
          <p>Inclus dans le pack, pour les parapharmaciens, aide-pharmaciens et préparateurs de l'officine.</p>
        </div>
        <div className="cycle-how-card note">
          <span className="tag note">Le +</span>
          <h3>Classeur qualité</h3>
          <p>Classeur qualité personnalisé, livret de synthèse, attestations. Quiz final et remise des documents.</p>
        </div>
      </div>
      </ReReveal>
      )}

      {cycle.sessions.length > 0 && (
        <ReReveal delay={60}>
        <div className="mv-block" id="programme-cycle">
          <p className="eyebrow">02 / Le programme</p>
          <h2>{cycle.id === 'bpo' ? (<>Trois séances en référence à l'<span>AMMPS</span>.</>) : (<>Le programme du <span>cycle.</span></>)}</h2>
          <p className="lead">{cycle.id === 'bpo'
            ? "Programme bâti sur la ligne directrice AMMPS des Bonnes Pratiques Officinales, prise en application de la loi 17-04. Deux formateurs co-animent, apports courts et situations réelles d'officine."
            : `Un parcours en ${cycle.sessions.length} ateliers, animé par ${cycle.trainers?.[0]?.name || "notre intervenant(e)"}. Des apports concrets, applicables au comptoir.`}</p>
          <div className="cyc-sessions">
            {cycle.sessions.map((s) => (
              <div className="cyc-session" key={s.label}>
                <div className="cyc-session-badge">
                  <span className="d">{s.badgeDay}</span>
                  <span className="m">{s.badgeMonth}</span>
                </div>
                <div className="cyc-session-body">
                  <div className="stag">{s.label}</div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </ReReveal>
      )}

      {cycle.byCity && cycle.cities && (
        <ReReveal>
        <div className="cycle-cities" id="villes">
          <div className="cycle-cities-inner">
            <div className="cities-head">
              <div>
                <p className="eyebrow">03 / Inscriptions par ville · cycle {cycle.short}</p>
                <h2>Choisissez votre ville.</h2>
                <p className="subw">
                  Le cycle {cycle.short} est une caravane : il se déplace dans 7 villes.{' '}
                  <b>Casablanca est ouverte.</b> Les autres villes ouvriront prochainement.
                </p>
              </div>
              <div className="cities-count" aria-label="Villes ouvertes et à venir">
                <b>{cycle.cities.filter((c) => c.statut === 'ouvert').length}</b> ville ouverte
                <i />
                <b>{cycle.cities.filter((c) => c.statut !== 'ouvert').length}</b> à venir
              </div>
            </div>
            <div className="city-grid">
              {cycle.cities.map((city) => (
                <article className={`city-card ${city.statut === 'ouvert' ? 'open' : ''}`} key={city.nom}>
                  <div className="city-card-top">
                    <span className="city-pin"><MapPin size={14} /></span>
                    <span className={`city-st ${city.statut}`}>
                      {city.statut === 'ouvert' ? 'Ouverte' : 'Bientôt'}
                    </span>
                  </div>
                  <h4>{city.nom}</h4>
                  <p className="city-dates">
                    <CalendarRange size={14} />
                    <span>{city.dates}</span>
                  </p>
                  <div className="city-foot">
                    <span className="city-group">{city.groupe}</span>
                    {city.statut === 'ouvert' ? (
                      <button className="city-cta" onClick={() => setReserveCity(city.nom)}>
                        Réserver <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        className="city-cta ghost"
                        onClick={() => {
                          setLeadInterest(`${cycle.short} — ${city.nom}`)
                          goSection('prevenir')
                        }}
                      >
                        Me prévenir
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="city-note">
              <BadgeCheck size={15} /> {cycle.id === 'bpo'
                ? 'Le présentiel concerne le pharmacien ; les 2 webinaires collaborateurs sont inclus automatiquement dans le pack.'
                : 'Réservez votre place : vous recevrez la confirmation et les modalités par WhatsApp.'}
            </p>
          </div>
        </div>
        </ReReveal>
      )}

      {cycle.price && (
        <ReReveal delay={60}>
        <div className="mv-block" id="tarif-cycle">
          <p className="eyebrow">04 / Tarif · cycle {cycle.short}</p>
          <h2>Un tarif clair, <span>par officine.</span></h2>
          <div className="cycle-price-wrap">
            <div className="cycle-price-card">
              <span className="price-tag"><BadgeCheck size={13} /> Pack officine</span>
              <div className="price-line">
                <span className="big">{cycle.price.amount.replace(/ ?DH.*$/, '')}</span>
                <span className="cur">DH HT</span>
              </div>
              <div className="lbl">{cycle.price.unit}</div>
              <ul>
                {cycle.price.includes.map((it) => (
                  <li key={it}><Check size={15} /> {it}</li>
                ))}
              </ul>
              <button className="button lime full" onClick={() => cycle.byCity ? setReserveCity(openCity) : setReserveCity('Casablanca / à distance')}>
                Réserver ma place <ArrowRight size={16} />
              </button>
            </div>
            <div className="cycle-side">
              <div className="cycle-ofppt">
                <span className="ofppt-ico"><Award size={20} /></span>
                <b>Possibilité de remboursement</b>
                <p>{cycle.price.note}</p>
                <a className="ofppt-link" href="https://www.ofppt.ma" target="_blank" rel="noreferrer">
                  Plus d'infos sur ofppt.ma <ArrowRight size={14} />
                </a>
              </div>
              <div className="price-facts">
                <span><Users size={15} /> {cycle.public}</span>
                <span><Monitor size={15} /> {cycle.byCity ? 'Présentiel + webinaires' : 'Présentiel ou à distance'}</span>
                <span><BadgeCheck size={15} /> Attestation incluse</span>
              </div>
            </div>
          </div>
        </div>
        </ReReveal>
      )}

      {cycle.trainers && cycle.trainers.length > 0 && (
        <ReReveal delay={60}>
        <div className="mv-block" id="formateurs-cycle">
          <p className="eyebrow">05 / {cycle.trainers.length > 1 ? 'Les formateurs' : "L'intervenante"} du cycle {cycle.short}</p>
          <h2>{cycle.trainers.length > 1 ? (<>Deux formateurs, <span>une même exigence.</span></>) : (<>Une experte, <span>au service de votre comptoir.</span></>)}</h2>
          <div className="cycle-trainers">
            {cycle.trainers.map((t, i) => (
              <div className="cycle-trainer" key={t.name}>
                {t.photo ? (
                  <img className="cycle-trainer-photo" src={t.photo} alt={t.name} loading="lazy" />
                ) : (
                  <div className="cycle-trainer-ini">{t.name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()}</div>
                )}
                <div>
                  <span className="cycle-trainer-role">Formateur {i + 1}</span>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cycle-org">
            <span>Organisé par</span>
            <img src="/cycles/pn-logo-clair.png" alt="Pharmacien Manager Academy" className="cycle-org-logo" />
            <span className="cycle-org-dot">·</span>
            <span>en partenariat avec</span>
            <img src="/cycles/esculab-expert.jpeg" alt="ESCULAB EXPERT" className="cycle-org-logo esculab" />
          </div>
        </div>
        </ReReveal>
      )}

      <ReReveal>
      <div className="cycle-lead" id="prevenir">
        <div className="cycle-lead-copy">
          <p className="eyebrow">Prochains cycles & villes</p>
          <h2>Soyez prévenu en <span>priorité.</span></h2>
          <p className="lead">
            {cycle.statut === 'ouvert'
              ? `Une autre ville vous intéresse pour le ${cycle.short}, ou un autre cycle ? Laissez-nous vos coordonnées : nous vous contactons dès l\'ouverture.`
              : `Laissez-nous vos coordonnées : dès l\'ouverture du cycle qui vous intéresse, nous vous contactons en premier.`}
          </p>
          <div className="cycle-lead-points">
            <span><BadgeCheck size={15} /> Alerte priorité à l\'ouverture</span>
            <span><BadgeCheck size={15} /> Un seul message, pas de spam</span>
            <span><BadgeCheck size={15} /> Vous nous aidez à ouvrir plus vite</span>
          </div>
        </div>
        <div className="form-card cycle-lead-form-card">
          <LeadForm key={leadInterest} source={`cycle:${cycle.id}`} options={leadOptions} defaultValue={leadInterest} />
        </div>
      </div>
      </ReReveal>

      {reserveCity && (
        <ReserveCityModal cycle={cycle} city={reserveCity} onClose={() => setReserveCity(null)} />
      )}
    </section>
  )
}

// ---------------------------------------------------------------------------
// Page inscription (panier + formulaire + WhatsApp)
// ---------------------------------------------------------------------------

function Inscription() {
  const cart = useCart()
  const n = cart.count
  const [form, setForm] = useState({ prenom: '', nom: '', tel: '', email: '', pharma: '', ville: '', adresseFacture: '', iceFacture: '' })
  const [tried, setTried] = useState(false)
  const [send, setSend] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [facture, setFacture] = useState(false)

  const total = useMemo(() => cartTotal(cart.lines), [cart.lines])
  const tva = facture ? Math.round(total * TVA_RATE) : 0
  const totalTtc = total + tva
  const ref = useMemo(() => cartRef(cart.lines), [cart.lines])
  const save = ref - total

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value })

  const requiredBase = ['prenom', 'nom', 'tel', 'email', 'pharma', 'ville'] as const
  const getEmpty = () => {
    const list: string[] = []
    requiredBase.forEach((k) => {
      if (!form[k].trim()) list.push(label(k))
    })
    if (facture) {
      if (!form.adresseFacture.trim()) list.push('Adresse de facturation')
      if (!form.iceFacture.trim()) list.push('ICE')
    }
    return list
  }
  const label = (k: string) => {
    switch (k) {
      case 'prenom':
        return 'Prénom'
      case 'nom':
        return 'Nom'
      case 'tel':
        return 'Téléphone'
      case 'email':
        return 'E-mail'
      case 'pharma':
        return 'Pharmacie ou faculté'
      case 'ville':
        return 'Ville'
      default:
        return k
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    const empty = getEmpty()
    if (empty.length || n === 0) return
    const ateliers = cart.lines.map((l) => {
      const w = workshopById(l.workshopId)!
      const p = linePrice(l, cart.lines)
      return {
        titre: w.title.split(' : ')[0],
        format: l.format === 'P' ? 'présentiel' : 'distanciel',
        date: w.date,
        prix: p,
        public: w.audience ?? 'pharmacien',
        promotions: isPromoWorkshop(w),
      }
    })
    const lignes = ateliers.map((a) => `- ${a.titre} (${a.format}, ${a.date}) : ${a.prix} DH${a.promotions ? ' · Promotions' : ''}`)
    const msg = [
      'Bonjour, je souhaite m\u2019inscrire au Passeport Formation.',
      '',
      'Mes coordonnées :',
      `- Nom et prénom : ${form.prenom} ${form.nom}`,
      `- Téléphone : ${form.tel}`,
      `- E-mail : ${form.email}`,
      `- Pharmacie ou faculté : ${form.pharma}`,
      `- Ville : ${form.ville}`,
      '',
      `Tarification : ${tierLabel(cart.lines)}`,
      'Ateliers :',
      ...lignes,
      facture
        ? `Sous-total (hors taxes) : ${total.toLocaleString('fr-FR')} DH`
        : '',
      facture ? `TVA 20% : ${tva.toLocaleString('fr-FR')} DH` : '',
      `Total à régler${facture ? ' (TTC)' : ' (HT)'} : ${totalTtc.toLocaleString('fr-FR')} DH`,
      save > 0 ? `Économie vs tarif unité : ${save.toLocaleString('fr-FR')} DH` : '',
      facture ? 'Je souhaite une facture.' : '',
      facture ? `Adresse de facturation : ${form.adresseFacture}` : '',
      facture ? `ICE : ${form.iceFacture}` : '',
      '',
      'Merci de me confirmer et de m\u2019envoyer le RIB.',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`, '_blank')

    if (APPS_SCRIPT_URL.startsWith('COLLER_ICI')) return
    try {
      setSend('sending')
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          prenom: form.prenom.trim(),
          nom: form.nom.trim(),
          tel: form.tel.trim(),
          email: form.email.trim(),
          pharma: form.pharma.trim(),
          ville: form.ville.trim(),
          adresseFacture: facture ? form.adresseFacture.trim() : '',
          iceFacture: facture ? form.iceFacture.trim() : '',
          formule: tierLabel(cart.lines),
          total,
          totalTtc,
          tva,
          facture,
          nbAteliers: n,
          ateliers,
        }),
      })
      const json = await res.json().catch(() => null)
      if (json && json.ok) { setSend('ok'); return }
      setSend('error')
    } catch {
      setSend('error')
    }
  }

  return (
    <section className="inscription">
      <div className="insc-head">
        <p className="eyebrow">08 / S'inscrire</p>
        <h1>
          Réservez votre <span>place.</span>
        </h1>
        <p className="lead">
          Composez votre panier, choisissez le format de chaque atelier, puis finalisez sur
          WhatsApp. On confirme le montant, on vous envoie le RIB, votre place est réservée.
        </p>
      </div>

      <div className="insc-grid">
        <div className="insc-form">
          <div className="form-card">
            <h2>Vos coordonnées</h2>
            <p className="hint">
              Tous les champs sont obligatoires.{' '}
              {facture && 'L’adresse de facturation et l’ICE sont requis pour la facture.'}
            </p>
            <form onSubmit={submit} noValidate>
              <div className="field-row">
                <label>
                  <span>Prénom</span>
                  <input
                    placeholder="Votre prénom"
                    value={form.prenom}
                    onChange={set('prenom')}
                    className={tried && !form.prenom.trim() ? 'err' : ''}
                  />
                </label>
                <label>
                  <span>Nom</span>
                  <input
                    placeholder="Votre nom"
                    value={form.nom}
                    onChange={set('nom')}
                    className={tried && !form.nom.trim() ? 'err' : ''}
                  />
                </label>
              </div>
              <div className="field-row">
                <label>
                  <span>Téléphone</span>
                  <input
                    placeholder="06 XX XX XX XX"
                    value={form.tel}
                    onChange={set('tel')}
                    className={tried && !form.tel.trim() ? 'err' : ''}
                  />
                </label>
                <label>
                  <span>E-mail</span>
                  <input
                    type="email"
                    placeholder="exemple@pharmacie.ma"
                    value={form.email}
                    onChange={set('email')}
                    className={tried && !form.email.trim() ? 'err' : ''}
                  />
                </label>
              </div>
              <div className="field-row">
                <label>
                  <span>Pharmacie ou faculté</span>
                  <input
                    placeholder="Ex : Pharmacie Centrale"
                    value={form.pharma}
                    onChange={set('pharma')}
                    className={tried && !form.pharma.trim() ? 'err' : ''}
                  />
                </label>
                <label>
                  <span>Ville</span>
                  <input
                    placeholder="Votre ville"
                    value={form.ville}
                    onChange={set('ville')}
                    className={tried && !form.ville.trim() ? 'err' : ''}
                  />
                </label>
              </div>
              {facture && (
                <>
                  <label>
                    <span>Adresse de facturation</span>
                    <textarea
                      rows={2}
                      placeholder="Adresse complète de la pharmacie / structure"
                      value={form.adresseFacture}
                      onChange={set('adresseFacture')}
                      className={tried && !form.adresseFacture.trim() ? 'err' : ''}
                    />
                  </label>
                  <label>
                    <span>ICE</span>
                    <input
                      placeholder="Ex : 001234567000029"
                      value={form.iceFacture}
                      onChange={set('iceFacture')}
                      className={tried && !form.iceFacture.trim() ? 'err' : ''}
                    />
                  </label>
                </>
              )}
              {tried && getEmpty().length > 0 && (
                <p className="form-err">Merci de renseigner : {getEmpty().join(', ')}.</p>
              )}
              {tried && n === 0 && <p className="form-err">Votre panier est vide.</p>}
            </form>
          </div>
        </div>

        <div className="cart-card">
          <div className="cart-hd">
            <h2>Votre panier</h2>
            <span className="cart-count">
              {n} atelier{n > 1 ? 's' : ''}
            </span>
          </div>

          {n === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={30} />
              <p>
                Votre panier est vide. Ajoutez des ateliers depuis le{' '}
                <Link to="/programme" className="text-link">
                  programme <ArrowRight size={13} />
                </Link>
                .
              </p>
            </div>
          ) : (
            <>
              <div className="cart-lines">
                {cart.lines.map((l) => {
                  const w = workshopById(l.workshopId)!
                  const distance = allowsDistance(w)
                  return (
                    <div className="ci" key={l.workshopId}>
                      <div>
                        <b>
                          {w.d} {w.mois}
                        </b>
                        <span>{w.title.split(' : ')[0]}</span>
                        {distance ? (
                          <>
                            <button
                              className={`ci-fmt ${l.format === 'P' ? 'on' : ''}`}
                              onClick={() => cart.setFormat(l.workshopId, 'P')}
                            >
                              Présentiel
                            </button>
                            <button
                              className={`ci-fmt ${l.format === 'D' ? 'on' : ''}`}
                              onClick={() => cart.setFormat(l.workshopId, 'D')}
                            >
                              Distanciel
                            </button>
                          </>
                        ) : (
                          <span className="ci-only">Présentiel · Casablanca</span>
                        )}
                      </div>
                      <div className="ci-right">
                        <div className="ci-price">
                          {isPromoWorkshop(w) && <s>{PROMO_REF} DH</s>}
                          <strong>{linePrice(l, cart.lines)} DH</strong>
                        </div>
                        <button className="ci-x" onClick={() => cart.remove(l.workshopId)}>
                          <Minus size={14} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="cart-ft">
                <div className="tier">{tierLabel(cart.lines)}</div>

                <div className="facture-box">
                  <b>Besoin d’une facture ?</b>
                  <p>
                    Les tarifs sont hors taxes. Avec facture, la TVA de 20 % est ajoutée au montant
                    ci-dessous, et l’adresse de facturation ainsi que l’ICE vous seront demandés.
                  </p>
                  <div className="facture-opts">
                    <button
                      type="button"
                      className={`facture-opt ${facture ? 'on' : ''}`}
                      onClick={() => setFacture(true)}
                      aria-pressed={facture}
                    >
                      Oui, avec facture
                    </button>
                    <button
                      type="button"
                      className={`facture-opt ${!facture ? 'on' : ''}`}
                      onClick={() => setFacture(false)}
                      aria-pressed={!facture}
                    >
                      Non, sans facture
                    </button>
                  </div>
                </div>

                <div className="sum-row">
                  <span>{facture ? 'Total TTC' : 'Total (HT)'}</span>
                  <strong>{totalTtc.toLocaleString('fr-FR')} DH</strong>
                </div>
                {facture && (
                  <div className="tva-row">
                    Sous-total HT : {total.toLocaleString('fr-FR')} DH · dont TVA 20 % :{' '}
                    {tva.toLocaleString('fr-FR')} DH
                  </div>
                )}
                {save > 0 && <div className="save-row">Vous économisez {save.toLocaleString('fr-FR')} DH</div>}
                <button className="button wa full" onClick={submit} disabled={send === 'sending'}>
                  <MessageCircle size={18} />{' '}
                  {send === 'sending' ? 'Envoi en cours…' : 'Finaliser sur WhatsApp'}
                </button>
                {send === 'ok' && (
                  <p className="rib-note send-ok">
                    Votre demande a bien été enregistrée. Nous revenons vers vous sur WhatsApp pour
                    confirmer et vous envoyer le RIB.
                  </p>
                )}
                {send === 'error' && (
                  <p className="rib-note send-err">
                    L'enregistrement a échoué, mais votre message WhatsApp a bien été ouvert.
                    Vous pouvez aussi nous contacter directement au +{AGENCY_WA.slice(0, 3)}{' '}
                    {AGENCY_WA.slice(3, 5)} {AGENCY_WA.slice(5, 7)} {AGENCY_WA.slice(7, 9)}{' '}
                    {AGENCY_WA.slice(9)}.
                  </p>
                )}
                <p className="rib-note tax-note">
                  {facture ? (
                    <>
                      Facture demandée : la <b>TVA de 20 %</b> est appliquée. Indiquez-nous vos
                      informations de facturation (nom, adresse, ICE / IF) sur WhatsApp.
                    </>
                  ) : (
                    <>
                      Les prix affichés sont <b>hors taxes</b>. Si vous souhaitez une facture, la TVA
                      sera ajoutée au montant.
                    </>
                  )}
                </p>
                <p className="rib-note">
                  Règlement par RIB après confirmation sur WhatsApp. Place réservée dès réception du
                  justificatif.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([])
  const value: CartCtx = {
    lines,
    add: (id, format) => setLines((l) => {
      const workshop = workshopById(id)
      const safeFormat = workshop && allowsDistance(workshop) ? format : 'P'
      return workshop && isWorkshopBookable(workshop) && !l.some((x) => x.workshopId === id)
        ? [...l, { workshopId: id, format: safeFormat }]
        : l
    }),
    remove: (id) => setLines((l) => l.filter((x) => x.workshopId !== id)),
    setFormat: (id, format) => setLines((l) =>
      l.map((x) => {
        if (x.workshopId !== id) return x
        const workshop = workshopById(id)
        return { ...x, format: workshop && allowsDistance(workshop) ? format : 'P' }
      }),
    ),
    clear: () => setLines([]),
    count: lines.length,
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

function PageSection({ children, page }: { children: React.ReactNode; page: string }) {
  return (
    <div className="subpage">
      <div className="subpage-nav">
        <Link to="/" className="text-link back">
          <ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> Accueil
        </Link>
        <span className="crumb">{page}</span>
      </div>
      {children}
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <Philosophie />
      <ModulesSection />
      <CyclesSection preview />
      <Programme />
      <AvisSection />
      <Tarifs />
      <Intervenants />
      <Galerie />
      <FAQSection />
    </>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/philosophie" element={<PageSection page="Philosophie"><Philosophie /></PageSection>} />
      <Route path="/modules" element={<PageSection page="Les modules"><ModulesSection /></PageSection>} />
      <Route path="/cycles" element={<PageSection page="Nos cycles"><CyclesSection /></PageSection>} />
      <Route path="/cycle/:id" element={<CycleDetail />} />
      <Route path="/programme" element={<PageSection page="Programme"><Programme /></PageSection>} />
      <Route path="/intervenants" element={<PageSection page="Intervenants"><Intervenants /></PageSection>} />
      <Route path="/avis" element={<PageSection page="Avis & photos"><AvisSection all /><Galerie all /></PageSection>} />
      <Route path="/galerie" element={<PageSection page="Galerie photos"><Galerie all /></PageSection>} />
      <Route path="/tarifs" element={<PageSection page="Formules et tarifs"><Tarifs /></PageSection>} />
      <Route path="/faq" element={<PageSection page="FAQ"><FAQSection /></PageSection>} />
      <Route path="/module/:id" element={<ModuleView />} />
      <Route path="/inscription" element={<Inscription />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cart = useCart()
  const navigate = useNavigate()
  const n = cart.count
  const total = useMemo(() => cartTotal(cart.lines), [cart.lines])
  const ref = useMemo(() => cartRef(cart.lines), [cart.lines])
  const save = ref - total

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const goFinalize = () => {
    onClose()
    navigate('/inscription')
  }

  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Votre panier">
        <div className="cd-head">
          <div>
            <h3>Votre panier</h3>
            {n > 0 && (
              <span className="cart-count">
                {n} atelier{n > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <button className="cd-close" onClick={onClose} aria-label="Fermer le panier">
            <X size={20} />
          </button>
        </div>

        {n === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={34} />
            <p>
              Votre panier est vide. Ajoutez des ateliers depuis le{' '}
              <button className="text-link" onClick={() => { onClose(); navigate('/programme') }}>
                programme <ArrowRight size={13} />
              </button>
              .
            </p>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {cart.lines.map((l) => {
                const w = workshopById(l.workshopId)!
                const distance = allowsDistance(w)
                return (
                  <div className="ci" key={l.workshopId}>
                    <div>
                      <b>
                        {w.d} {w.mois}
                      </b>
                      <span>{w.title.split(' : ')[0]}</span>
                      {distance ? (
                        <div className="ci-fmts">
                          <button
                            className={`ci-fmt ${l.format === 'P' ? 'on' : ''}`}
                            onClick={() => cart.setFormat(l.workshopId, 'P')}
                          >
                            Présentiel
                          </button>
                          <button
                            className={`ci-fmt ${l.format === 'D' ? 'on' : ''}`}
                            onClick={() => cart.setFormat(l.workshopId, 'D')}
                          >
                            Distanciel
                          </button>
                        </div>
                      ) : (
                        <span className="ci-only">Présentiel · Casablanca</span>
                      )}
                    </div>
                    <div className="ci-right">
                      <div className="ci-price">
                        {isPromoWorkshop(w) && <s>{PROMO_REF} DH</s>}
                        <strong>{linePrice(l, cart.lines)} DH</strong>
                      </div>
                      <button className="ci-x" onClick={() => cart.remove(l.workshopId)} aria-label="Retirer du panier">
                        <Minus size={14} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="cart-ft">
              <div className="tier">{tierLabel(cart.lines)}</div>
              <div className="sum-row">
                <span>Total HT</span>
                <strong>{total.toLocaleString('fr-FR')} DH</strong>
              </div>
              <div className="tva-row">
                TVA 20 % avec facture : {Math.round(total * TVA_RATE).toLocaleString('fr-FR')} DH ·
                soit {Math.round(total * (1 + TVA_RATE)).toLocaleString('fr-FR')} DH TTC
              </div>
              {save > 0 && <div className="save-row">Vous économisez {save.toLocaleString('fr-FR')} DH</div>}
              <button className="button wa full" onClick={goFinalize}>
                <MessageCircle size={18} /> Finaliser sur WhatsApp
              </button>
              <button className="cd-secondary" onClick={goFinalize}>
                Renseigner mes coordonnées <ArrowRight size={15} />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      className={`to-top ${show ? 'in' : ''}`}
      aria-label="Revenir en haut"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={18} />
    </button>
  )
}

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${AGENCY_WA}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Nous contacter sur WhatsApp"
      title="Contactez-nous sur WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
  )
}

function AppShell() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const t = localStorage.getItem('pf-theme')
      if (t === 'light' || t === 'dark') return t
    } catch {}
    return 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('pf-theme', theme)
    } catch {}
  }, [theme])

  return (
    <div className="site-shell">
      <Cursor />
      <ScrollToTop />
      <TopMarquee />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onCartOpen={() => setCartOpen(true)}
      />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ScrollTop />
      <WhatsAppFloat />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
