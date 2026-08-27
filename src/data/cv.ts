/**
 * Source unique de vérité pour tout le contenu du site.
 * Pour mettre à jour le portfolio, on modifie CE fichier — jamais le markup.
 */

export interface Attribut {
  label: string;
  /** Score façon fiche de perso (3–20), ou "—" quand la notation n'a pas de sens. */
  score: string;
  /** Remplissage de la barre, 0–100. */
  fill: number;
  tags: string[];
}

export interface Quete {
  periode: string;
  statut: 'active' | 'done';
  titre: string;
  organisation: string;
  taches: string[];
}

export interface Formation {
  annees: string;
  intitule: string;
  /** Deuxième ligne du diplôme, optionnelle. */
  precision?: string;
  ecole: string;
  mention?: string;
}

export interface ContactRow {
  icone: string;
  label: string;
  valeur: string;
  href?: string;
  externe?: boolean;
}

export interface StatTerminal {
  nom: string;
  fill: number;
  score: string;
}

export interface Roll {
  nat: string;
  variante: '' | 'crit' | 'fail';
  message: string;
}

export const identite = {
  prenom: 'Dylan',
  nom: 'Lefebvre',
  metier: 'Administrateur Systèmes & Réseaux',
  specialite: 'Cybersécurité',
  classe: 'Administrateur Systèmes',
  niveau: 6,
  niveauMax: 10,
  guilde: 'ELCIA-ERP · CDI',
  base: 'Tarbes, 65000',
  email: 'd.lefebvre.sn@gmail.com',
  telephone: '06 41 39 85 91',
  telephoneHref: '0641398591',
  linkedin: 'https://linkedin.com/in/dylan-lefebvre-208949205/',
  linkedinLabel: 'linkedin.com/in/dylan-lefebvre-208949205',
  devise: 'Maintenir ce qui ne doit jamais tomber.',
};

export const seo = {
  titre: `${identite.prenom} ${identite.nom} — ${identite.metier}`,
  description:
    "Administrateur systèmes et réseaux à Tarbes, spécialisé en infrastructure, virtualisation et cybersécurité. Windows Server, Active Directory, Fortinet, Microsoft 365.",
  /** Image Open Graph à déposer dans public/ (1200×630). */
  ogImage: '/og.png',
};

export const heroLore: string[] = [
  'Infrastructure, réseaux, cybersécurité.',
  'CDI chez ELCIA-ERP depuis 2022.',
];

export const statsTerminal: StatTerminal[] = [
  { nom: 'Infrastructure', fill: 90, score: '18' },
  { nom: 'Réseaux', fill: 80, score: '16' },
  { nom: 'Cyberséc.', fill: 75, score: '15' },
  { nom: 'Cloud', fill: 70, score: '14' },
  { nom: 'Virt.', fill: 65, score: '13' },
];

export const traits: string[] = [
  'Fortinet Adept — NSE certifié',
  'Infrastructure Résiliente — 0 downtime',
  'Vrai-Nerd de JdR — immunité Nat 1',
];

export const attributs: Attribut[] = [
  { label: 'Infrastructure', score: '18', fill: 90, tags: ['Windows Server', 'Linux', 'Active Directory', 'Support N2'] },
  { label: 'Réseaux', score: '16', fill: 80, tags: ['TCP/IP', 'DNS', 'DHCP', 'VLAN'] },
  { label: 'Cybersécurité', score: '15', fill: 75, tags: ['Fortinet', 'Pare-feux', 'Backup infra'] },
  { label: 'Cloud & Collab', score: '14', fill: 70, tags: ['Microsoft 365', 'Entra ID', 'Azure AD'] },
  { label: 'Virtualisation', score: '13', fill: 65, tags: ['VMware', 'Hyper-V', 'Docker Compose'] },
  { label: 'Langues', score: '—', fill: 55, tags: ['Français — natif', 'Anglais — B1'] },
];

export const quetes: Quete[] = [
  {
    periode: "2022 → Aujourd'hui",
    statut: 'active',
    titre: 'Administrateur Systèmes & Réseaux · Cybersécurité',
    organisation: 'ELCIA-ERP (anciennement ISIA) — Juillian · Alternance → CDI',
    taches: [
      "Maintenance et administration de l'infrastructure IT — serveurs, réseau",
      'Gestion des comptes et droits via Active Directory',
      "Support technique, diagnostic et résolution d'incidents",
      'Supervision et amélioration des systèmes existants',
      "Sécurisation de l'infra — pare-feu Fortinet, bonnes pratiques",
      'Mise en place et suivi de solutions de cybersécurité',
    ],
  },
  {
    periode: '2021 → 2022',
    statut: 'done',
    titre: 'Technicien Réseaux & Systèmes',
    organisation: 'RIS (anciennement AAT) — Lourdes',
    taches: [
      "Installation et maintenance d'équipements informatiques",
      'Déploiement et support ERP Odoo',
      'Assistance technique et formation utilisateurs',
      'Initiation à la cybersécurité',
    ],
  },
  {
    periode: '2018 → 2020',
    statut: 'done',
    titre: 'Stages — Initiation terrain',
    organisation: 'Mouse-Micro65 & SoHappy',
    taches: [
      'Maintenance informatique & assemblage PC clients',
      'Relation client · Développement web WordPress',
    ],
  },
];

export const formations: Formation[] = [
  { annees: '2022 → 2024', intitule: 'Master Informatique', precision: 'Manager de projet informatique', ecole: 'ESTIAM · Lycée Saint Pierre, Tarbes' },
  { annees: '2021 → 2022', intitule: 'Bachelor Informatique', ecole: 'ESTIAM · Lycée Saint Pierre, Tarbes' },
  { annees: '2019 → 2021', intitule: 'BTS Systèmes Numériques', precision: 'Informatique et Réseau', ecole: 'Lycée Saint Pierre, Tarbes' },
  { annees: '2017 → 2019', intitule: 'Bac Pro Systèmes Numériques', precision: 'option Réseaux & Comm.', ecole: 'Lycée Saint Pierre, Tarbes', mention: 'Mention Très Bien' },
];

export const contactRows: ContactRow[] = [
  { icone: '✉', label: 'Email', valeur: identite.email, href: `mailto:${identite.email}` },
  { icone: '✆', label: 'Téléphone', valeur: identite.telephone, href: `tel:${identite.telephoneHref}` },
  { icone: '◈', label: 'Localisation', valeur: 'Tarbes — Hautes-Pyrénées, 65000' },
  { icone: '⬡', label: 'LinkedIn', valeur: identite.linkedinLabel, href: identite.linkedin, externe: true },
  { icone: '◯', label: 'Mobilité', valeur: 'Permis B · Véhicule personnel' },
];

export const profil: string[] = [
  "Né en 2001, passionné d'informatique depuis toujours. Parcours construit de A à Z — Bac Pro, BTS, Bachelor, Master — avec trois postes où j'ai touché à tous les aspects de l'administration IT.",
  "Aujourd'hui en CDI chez ELCIA-ERP : je maintiens et fais évoluer une infrastructure critique. J'aime que les systèmes soient propres, documentés et robustes.",
];

export const loisirs = 'Jeux de rôle · Rédaction · Escalade.';

export const rolls: Roll[] = [
  { nat: 'Nat 20', variante: 'crit', message: "Jet de Fortitude — L'infra ne peut pas tomber. Critique total." },
  { nat: '20', variante: 'crit', message: 'Active Directory synchronisé en 0,3s. Aucune erreur. Impeccable.' },
  { nat: '19', variante: '', message: 'Le pare-feu Fortinet tient bon. Toutes les règles en ordre.' },
  { nat: '18', variante: '', message: 'Migration Azure AD réussie. Aucun utilisateur perturbé.' },
  { nat: '15', variante: '', message: "Jet de Perception — Dylan repère l'anomalie réseau avant l'alerte." },
  { nat: '13', variante: '', message: "Jet d'Initiative — Le ticket de support est déjà résolu." },
  { nat: '10', variante: '', message: 'La VM répond... après le troisième ping. Ça compte.' },
  { nat: '7', variante: '', message: 'Échec partiel — Le câble RJ45 était mal serti. Encore.' },
  { nat: '4', variante: 'fail', message: 'Jet de Dextérité raté — Un VLAN mal configuré. Reboot requis.' },
  { nat: 'Nat 1', variante: 'fail', message: 'Échec critique — Dylan a éteint le bon serveur... par erreur. (ça arrive)' },
];

export const navItems = [
  { href: '#attributs', label: 'Attributs' },
  { href: '#quetes', label: 'Quêtes' },
  { href: '#formation', label: 'Maîtrises' },
  { href: '#contact', label: 'Contact' },
];
