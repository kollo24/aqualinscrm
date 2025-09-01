import React from 'react';
import { 
  Users, 
  CreditCard, 
  Package, 
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Calendar,
  Activity,
  Wrench
} from 'lucide-react';
import { customers, subscriptions, machines, spareParts, maintenanceRecords } from '../data/mockData';

export default function Dashboard() {
  const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active').length;
  const totalCustomers = customers.length;
  const machinesInStock = machines.filter(machine => machine.status === 'in-stock').length;
  const lowStockParts = spareParts.filter(part => part.quantity <= part.minQuantity).length;
  const upcomingMaintenance = maintenanceRecords.filter(record => 
    record.status === 'scheduled' && 
    new Date(record.scheduledDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  ).length;

  const monthlyRevenue = subscriptions
    .filter(sub => sub.status === 'active')
    .reduce((total, sub) => total + sub.monthlyRate, 0);

  const stats = [
    {
      name: 'Clients Actifs',
      value: totalCustomers,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive',
    },
    {
      name: 'Abonnements Actifs',
      value: activeSubscriptions,
      icon: CreditCard,
      color: 'bg-green-500',
      change: '+8%',
      changeType: 'positive',
    },
    {
      name: 'Revenus Mensuels',
      value: `${monthlyRevenue.toLocaleString()} XOF`,
      icon: DollarSign,
      color: 'bg-emerald-500',
      change: '+15%',
      changeType: 'positive',
    },
    {
      name: 'Machines en Stock',
      value: machinesInStock,
      icon: Package,
      color: 'bg-purple-500',
      change: '-2',
      changeType: 'neutral',
    },
  ];

  const alerts = [
    ...(lowStockParts > 0 ? [{
      type: 'warning' as const,
      message: `${lowStockParts} pièce(s) en rupture de stock`,
      icon: AlertTriangle,
    }] : []),
    ...(upcomingMaintenance > 0 ? [{
      type: 'info' as const,
      message: `${upcomingMaintenance} maintenance(s) prévue(s) cette semaine`,
      icon: Calendar,
    }] : []),
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
          <p className="text-gray-600 mt-1">Vue d'ensemble des activités Aqualins</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Dernière mise à jour</p>
          <p className="text-lg font-semibold text-gray-900">
            {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 
                      stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Alertes et Notifications
          </h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => {
              const Icon = alert.icon;
              return (
                <div key={index} className={`flex items-center p-3 rounded-lg ${
                  alert.type === 'warning' ? 'bg-amber-50 border border-amber-200' : 'bg-blue-50 border border-blue-200'
                }`}>
                  <Icon className={`h-5 w-5 mr-3 ${
                    alert.type === 'warning' ? 'text-amber-600' : 'text-blue-600'
                  }`} />
                  <span className={`font-medium ${
                    alert.type === 'warning' ? 'text-amber-800' : 'text-blue-800'
                  }`}>
                    {alert.message}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Derniers Clients</h2>
          <div className="space-y-4">
            {customers.slice(-3).reverse().map((customer) => (
              <div key={customer.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${
                  customer.type === 'company' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  <Users className={`h-4 w-4 ${
                    customer.type === 'company' ? 'text-blue-600' : 'text-green-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-500 capitalize">{customer.type}</p>
                </div>
                <span className="text-xs text-gray-400">
                  {customer.createdAt.toLocaleDateString('fr-FR')}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Prochaine</h2>
          <div className="space-y-4">
            {maintenanceRecords.slice(0, 3).map((record) => {
              const machine = machines.find(m => m.id === record.machineId);
              const customer = customers.find(c => c.id === record.customerId);
              return (
                <div key={record.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 rounded-full bg-orange-100">
                    <Wrench className="h-4 w-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{customer?.name}</p>
                    <p className="text-sm text-gray-500">{machine?.model}</p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {record.scheduledDate.toLocaleDateString('fr-FR')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl shadow-lg p-6 text-white">
        <h2 className="text-xl font-semibold mb-4">Aperçu Financier</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">{monthlyRevenue.toLocaleString()} XOF</p>
            <p className="text-blue-100">Revenus Mensuels</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{(monthlyRevenue * 12).toLocaleString()} XOF</p>
            <p className="text-blue-100">Projection Annuelle</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{machines.filter(m => m.status === 'installed').length}</p>
            <p className="text-blue-100">Machines Installées</p>
          </div>
        </div>
      </div>
    </div>
  );
}