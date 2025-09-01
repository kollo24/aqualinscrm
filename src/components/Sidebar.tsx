import React from 'react';
import { 
  Home, 
  Users, 
  CreditCard, 
  Package, 
  Wrench, 
  BarChart3, 
  Droplets,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigation = [
  { id: 'dashboard', name: 'Tableau de Bord', icon: Home },
  { id: 'customers', name: 'Clients', icon: Users },
  { id: 'subscriptions', name: 'Abonnements', icon: CreditCard },
  { id: 'inventory', name: 'Inventaire', icon: Package },
  { id: 'maintenance', name: 'Maintenance', icon: Wrench },
  { id: 'analytics', name: 'Analyses', icon: BarChart3 },
  { id: 'settings', name: 'Paramètres', icon: Settings },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="bg-white shadow-lg w-64 min-h-screen border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Droplets className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Aqualins</h1>
            <p className="text-sm text-gray-500">CRM System</p>
          </div>
        </div>
      </div>
      
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}