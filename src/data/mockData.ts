// Mock data for the dashboard
export interface Project {
  id: number;
  name: string;
  client: string;
  progress: number;
  status: 'En cours' | 'Terminé' | 'En attente';
  deadline: string;
  budget: number;
  team: string[];
}

export interface Client {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  projects: number;
  totalValue: number;
  status: 'Actif' | 'Inactif' | 'Prospect';
  lastContact: string;
}

export interface Invoice {
  id: number;
  client: string;
  project: string;
  amount: number;
  date: string;
  dueDate: string;
  status: 'Payée' | 'En attente' | 'En retard';
}

export interface Message {
  id: number;
  sender: string;
  content: string;
  time: string;
  avatar: string;
  read: boolean;
}

export interface Notification {
  id: number;
  title: string;
  content: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
}

export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  avatar: string;
  notifications: number;
}

// Mock projects data
export const projects: Project[] = [
  {
    id: 1,
    name: 'Refonte site e-commerce',
    client: 'Boutique Moderne',
    progress: 75,
    status: 'En cours',
    deadline: '30/10/2025',
    budget: 15000,
    team: ['Alex D.', 'Marie L.', 'Thomas B.']
  },
  {
    id: 2,
    name: 'Application mobile native',
    client: 'TechSolutions',
    progress: 30,
    status: 'En cours',
    deadline: '15/12/2025',
    budget: 25000,
    team: ['Julie M.', 'Romain F.']
  },
  {
    id: 3,
    name: 'Intégration CRM',
    client: 'ConseilPro',
    progress: 100,
    status: 'Terminé',
    deadline: '10/09/2025',
    budget: 8000,
    team: ['Sophie T.', 'Paul D.', 'Lucas G.']
  },
  {
    id: 4,
    name: 'Plateforme de formation',
    client: 'EduGroup',
    progress: 50,
    status: 'En cours',
    deadline: '05/11/2025',
    budget: 20000,
    team: ['Emma R.', 'David L.']
  },
  {
    id: 5,
    name: 'Système de facturation',
    client: 'Comptable & Co',
    progress: 10,
    status: 'En attente',
    deadline: '20/01/2026',
    budget: 12000,
    team: ['Marc V.', 'Lucie B.']
  }
];

// Mock clients data
export const clients: Client[] = [
  {
    id: 1,
    name: 'Pierre Durand',
    company: 'Boutique Moderne',
    email: 'p.durand@boutiquemoderne.fr',
    phone: '06 12 34 56 78',
    projects: 2,
    totalValue: 23000,
    status: 'Actif',
    lastContact: '22/09/2025'
  },
  {
    id: 2,
    name: 'Sylvie Martin',
    company: 'TechSolutions',
    email: 's.martin@techsolutions.fr',
    phone: '07 23 45 67 89',
    projects: 1,
    totalValue: 25000,
    status: 'Actif',
    lastContact: '18/09/2025'
  },
  {
    id: 3,
    name: 'Jean Petit',
    company: 'ConseilPro',
    email: 'j.petit@conseilpro.fr',
    phone: '06 34 56 78 90',
    projects: 3,
    totalValue: 30000,
    status: 'Actif',
    lastContact: '20/09/2025'
  },
  {
    id: 4,
    name: 'Marie Leroy',
    company: 'EduGroup',
    email: 'm.leroy@edugroup.fr',
    phone: '07 45 67 89 01',
    projects: 1,
    totalValue: 20000,
    status: 'Actif',
    lastContact: '15/09/2025'
  },
  {
    id: 5,
    name: 'Philippe Dubois',
    company: 'Comptable & Co',
    email: 'p.dubois@comptable.fr',
    phone: '06 56 78 90 12',
    projects: 1,
    totalValue: 12000,
    status: 'Prospect',
    lastContact: '10/09/2025'
  }
];

// Mock invoices data
export const invoices: Invoice[] = [
  {
    id: 101,
    client: 'Boutique Moderne',
    project: 'Refonte site e-commerce',
    amount: 7500,
    date: '15/09/2025',
    dueDate: '15/10/2025',
    status: 'En attente'
  },
  {
    id: 102,
    client: 'TechSolutions',
    project: 'Application mobile native',
    amount: 10000,
    date: '10/09/2025',
    dueDate: '10/10/2025',
    status: 'Payée'
  },
  {
    id: 103,
    client: 'ConseilPro',
    project: 'Intégration CRM',
    amount: 8000,
    date: '05/09/2025',
    dueDate: '05/10/2025',
    status: 'Payée'
  },
  {
    id: 104,
    client: 'EduGroup',
    project: 'Plateforme de formation',
    amount: 8000,
    date: '20/08/2025',
    dueDate: '20/09/2025',
    status: 'En retard'
  }
];

// Mock messages data
export const messages: Message[] = [
  {
    id: 1,
    sender: 'Pierre Durand',
    content: 'Bonjour, pouvez-vous m'envoyer le devis mis à jour pour le projet de refonte ?',
    time: 'Aujourd'hui, 10:15',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80',
    read: false
  },
  {
    id: 2,
    sender: 'Sylvie Martin',
    content: 'J'ai validé les maquettes de l'application. On peut passer à l'étape suivante.',
    time: 'Aujourd'hui, 09:32',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80',
    read: true
  },
  {
    id: 3,
    sender: 'Jean Petit',
    content: 'Merci pour la présentation d'hier. Pouvons-nous fixer une réunion pour discuter des prochaines étapes?',
    time: 'Hier, 16:48',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80',
    read: true
  }
];

// Mock notifications data
export const notifications: Notification[] = [
  {
    id: 1,
    title: 'Paiement reçu',
    content: 'TechSolutions a réglé la facture #102',
    time: 'Il y a 1 heure',
    type: 'success',
    read: false
  },
  {
    id: 2,
    title: 'Nouveau commentaire',
    content: 'Marie L. a commenté sur le projet "Refonte site e-commerce"',
    time: 'Il y a 3 heures',
    type: 'info',
    read: false
  },
  {
    id: 3,
    title: 'Échéance proche',
    content: 'Le projet "Plateforme de formation" atteint sa deadline dans 7 jours',
    time: 'Il y a 1 jour',
    type: 'warning',
    read: true
  },
  {
    id: 4,
    title: 'Facture en retard',
    content: 'La facture #104 pour EduGroup est en retard de paiement',
    time: 'Il y a 2 jours',
    type: 'error',
    read: true
  }
];

// Mock user data
export const currentUser: User = {
  id: 1,
  name: 'Alexandre Martin',
  role: 'Chef de Projet',
  email: 'a.martin@entreprise.fr',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80',
  notifications: 2
};

// Analytics data for dashboard
export const analyticsData = {
  revenue: {
    total: 250000,
    growth: 12.5,
    monthly: [15000, 18000, 20000, 17500, 22000, 24000, 26000, 23000, 25000, 28000, 26500, 30000]
  },
  projects: {
    total: 28,
    active: 12,
    completed: 16,
    statusDistribution: [12, 16, 5] // active, completed, on hold
  },
  clients: {
    total: 45,
    active: 32,
    growth: 8.2
  },
  tasks: {
    total: 156,
    completed: 120,
    inProgress: 28,
    pending: 8,
    completion: 76.9
  }
};
