export interface Customer {
  id: string;
  name: string;
  type: 'company' | 'household';
  email: string;
  phone: string;
  address: string;
  createdAt: Date;
  isActive: boolean;
}

export interface Subscription {
  id: string;
  customerId: string;
  planType: '12' | '36' | '60';
  monthlyRate: number;
  startDate: Date;
  endDate: Date;
  machineId: string;
  installationPaid: boolean;
  status: 'active' | 'expired' | 'cancelled';
}

export interface Machine {
  id: string;
  serialNumber: string;
  model: string;
  status: 'in-stock' | 'installed' | 'maintenance';
  location?: string;
  customerId?: string;
  installDate?: Date;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
}

export interface SparePart {
  id: string;
  name: string;
  partNumber: string;
  quantity: number;
  minQuantity: number;
  unitCost: number;
  supplier: string;
}

export interface MaintenanceRecord {
  id: string;
  machineId: string;
  customerId: string;
  scheduledDate: Date;
  completedDate?: Date;
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue';
  technician?: string;
  notes?: string;
  partsUsed: Array<{
    partId: string;
    quantity: number;
  }>;
}

export interface Payment {
  id: string;
  customerId: string;
  subscriptionId: string;
  amount: number;
  type: 'installation' | 'monthly' | 'maintenance';
  date: Date;
  status: 'pending' | 'paid' | 'overdue';
}