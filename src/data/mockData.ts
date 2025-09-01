import { Customer, Subscription, Machine, SparePart, MaintenanceRecord, Payment } from '../types';

export const customers: Customer[] = [
  {
    id: '1',
    name: 'SONATEL',
    type: 'company',
    email: 'contact@sonatel.sn',
    phone: '+221 33 859 7000',
    address: '46 Boulevard de la République, Dakar',
    createdAt: new Date('2024-01-15'),
    isActive: true,
  },
  {
    id: '2',
    name: 'Famille Diop',
    type: 'household',
    email: 'omar.diop@gmail.com',
    phone: '+221 77 123 4567',
    address: 'Cité Keur Gorgui, Lot 25, Dakar',
    createdAt: new Date('2024-02-20'),
    isActive: true,
  },
  {
    id: '3',
    name: 'Banque Atlantique',
    type: 'company',
    email: 'info@ba-senegal.com',
    phone: '+221 33 849 9500',
    address: 'Avenue Léopold Sédar Senghor, Dakar',
    createdAt: new Date('2024-03-10'),
    isActive: true,
  },
];

export const subscriptions: Subscription[] = [
  {
    id: '1',
    customerId: '1',
    planType: '36',
    monthlyRate: 19500,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2027-01-15'),
    machineId: 'M001',
    installationPaid: true,
    status: 'active',
  },
  {
    id: '2',
    customerId: '2',
    planType: '12',
    monthlyRate: 28500,
    startDate: new Date('2024-02-20'),
    endDate: new Date('2025-02-20'),
    machineId: 'M002',
    installationPaid: true,
    status: 'active',
  },
];

export const machines: Machine[] = [
  {
    id: 'M001',
    serialNumber: 'AQ-2024-001',
    model: 'AquaPure Pro 500L',
    status: 'installed',
    location: 'SONATEL - Bureau Principal',
    customerId: '1',
    installDate: new Date('2024-01-15'),
    lastMaintenance: new Date('2024-01-15'),
    nextMaintenance: new Date('2024-04-15'),
  },
  {
    id: 'M002',
    serialNumber: 'AQ-2024-002',
    model: 'AquaPure Home 200L',
    status: 'installed',
    location: 'Famille Diop - Résidence',
    customerId: '2',
    installDate: new Date('2024-02-20'),
    lastMaintenance: new Date('2024-02-20'),
    nextMaintenance: new Date('2024-05-20'),
  },
  {
    id: 'M003',
    serialNumber: 'AQ-2024-003',
    model: 'AquaPure Pro 500L',
    status: 'in-stock',
  },
  {
    id: 'M004',
    serialNumber: 'AQ-2024-004',
    model: 'AquaPure Home 200L',
    status: 'in-stock',
  },
];

export const spareParts: SparePart[] = [
  {
    id: '1',
    name: 'Filtre Principal',
    partNumber: 'FP-001',
    quantity: 25,
    minQuantity: 10,
    unitCost: 15000,
    supplier: 'AquaTech SARL',
  },
  {
    id: '2',
    name: 'Membrane RO',
    partNumber: 'MRO-002',
    quantity: 8,
    minQuantity: 5,
    unitCost: 45000,
    supplier: 'HydroParts International',
  },
  {
    id: '3',
    name: 'Pompe de Circulation',
    partNumber: 'PC-003',
    quantity: 3,
    minQuantity: 5,
    unitCost: 85000,
    supplier: 'AquaTech SARL',
  },
];

export const maintenanceRecords: MaintenanceRecord[] = [
  {
    id: '1',
    machineId: 'M001',
    customerId: '1',
    scheduledDate: new Date('2024-04-15'),
    status: 'scheduled',
    partsUsed: [],
  },
  {
    id: '2',
    machineId: 'M002',
    customerId: '2',
    scheduledDate: new Date('2024-05-20'),
    status: 'scheduled',
    partsUsed: [],
  },
];

export const payments: Payment[] = [
  {
    id: '1',
    customerId: '1',
    subscriptionId: '1',
    amount: 50000,
    type: 'installation',
    date: new Date('2024-01-15'),
    status: 'paid',
  },
  {
    id: '2',
    customerId: '1',
    subscriptionId: '1',
    amount: 19500,
    type: 'monthly',
    date: new Date('2024-01-15'),
    status: 'paid',
  },
  {
    id: '3',
    customerId: '2',
    subscriptionId: '2',
    amount: 50000,
    type: 'installation',
    date: new Date('2024-02-20'),
    status: 'paid',
  },
];

export const planOptions = [
  { months: 12, rate: 28500, label: '12 mois - 28 500 XOF/mois' },
  { months: 36, rate: 19500, label: '36 mois - 19 500 XOF/mois' },
  { months: 60, rate: 14500, label: '60 mois - 14 500 XOF/mois' },
];