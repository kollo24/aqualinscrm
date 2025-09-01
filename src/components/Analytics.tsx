import React from 'react';
import { TrendingUp, DollarSign, Users, Calendar, Target, BarChart3 } from 'lucide-react';
import { customers, subscriptions, machines, maintenanceRecords, payments } from '../data/mockData';

export default function Analytics() {
  // Calculate metrics
  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const monthlyRevenue = subscriptions.filter(s => s.status === 'active').reduce((sum, s) => sum + s.monthlyRate, 0);
  const averageSubscriptionValue = subscriptions.length > 0 ? 
    subscriptions.reduce((sum, s) => sum + (s.monthlyRate * parseInt(s.planType)), 0) / subscriptions.length : 0;

  const customerGrowth = customers.filter(c => {
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    return c.createdAt >= monthAgo;
  }).length;

  const maintenanceCompliance = maintenanceRecords.filter(r => r.status === 'completed').length / 
    (maintenanceRecords.length || 1) * 100;

  const planDistribution = [
    { plan: '12 mois', count: subscriptions.filter(s => s.planType === '12').length, color: 'bg-blue-500' },
    { plan: '36 mois', count: subscriptions.filter(s => s.planType === '36').length, color: 'bg-green-500' },
    { plan: '60 mois', count: subscriptions.filter(s => s.planType === '60').length, color: 'bg-purple-500' },
  ];

  const maxPlanCount = Math.max(...planDistribution.map(p => p.count));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analyses et Rapports</h1>
          <p className="text-gray-600 mt-1">Vue d'ensemble des performances et tendances</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors">
            <BarChart3 className="h-5 w-5" />
            <span>Exporter Rapport</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Revenus Total</p>
              <p className="text-2xl font-bold text-gray-900">{totalRevenue.toLocaleString()} XOF</p>
              <p className="text-sm text-green-600 font-medium">+24% vs mois dernier</p>
            </div>
            <div className="p-3 rounded-full bg-green-500">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Revenus Mensuels</p>
              <p className="text-2xl font-bold text-gray-900">{monthlyRevenue.toLocaleString()} XOF</p>
              <p className="text-sm text-green-600 font-medium">+12% vs mois dernier</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Nouveaux Clients</p>
              <p className="text-2xl font-bold text-gray-900">{customerGrowth}</p>
              <p className="text-sm text-green-600 font-medium">Ce mois</p>
            </div>
            <div className="p-3 rounded-full bg-purple-500">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Taux Maintenance</p>
              <p className="text-2xl font-bold text-gray-900">{maintenanceCompliance.toFixed(1)}%</p>
              <p className="text-sm text-green-600 font-medium">Conformité</p>
            </div>
            <div className="p-3 rounded-full bg-orange-500">
              <Target className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Plan Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Distribution des Plans</h2>
          <div className="space-y-4">
            {planDistribution.map((item) => (
              <div key={item.plan} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-gray-600">{item.plan}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div
                    className={`h-6 rounded-full ${item.color} transition-all duration-500`}
                    style={{ width: `${(item.count / maxPlanCount) * 100}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    {item.count}
                  </span>
                </div>
                <div className="w-16 text-sm text-gray-600 text-right">
                  {((item.count / subscriptions.length) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Répartition des Revenus</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-blue-900">Abonnements Mensuels</p>
                  <p className="text-sm text-blue-700">{subscriptions.filter(s => s.status === 'active').length} actifs</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-blue-900">{monthlyRevenue.toLocaleString()}</p>
                <p className="text-sm text-blue-700">XOF/mois</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-500 rounded-lg">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-green-900">Installations</p>
                  <p className="text-sm text-green-700">{payments.filter(p => p.type === 'installation' && p.status === 'paid').length} payées</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-900">
                  {payments.filter(p => p.type === 'installation' && p.status === 'paid')
                    .reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                </p>
                <p className="text-sm text-green-700">XOF</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-500 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-purple-900">Valeur Moyenne</p>
                  <p className="text-sm text-purple-700">par abonnement</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-purple-900">{averageSubscriptionValue.toLocaleString()}</p>
                <p className="text-sm text-purple-700">XOF</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl shadow-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-4">Résumé des Performances</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Croissance</h3>
            <ul className="space-y-1 text-blue-100">
              <li>• {customerGrowth} nouveaux clients ce mois</li>
              <li>• {subscriptions.filter(s => s.status === 'active').length} abonnements actifs</li>
              <li>• {machines.filter(m => m.status === 'installed').length} machines déployées</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Opérations</h3>
            <ul className="space-y-1 text-blue-100">
              <li>• {maintenanceCompliance.toFixed(1)}% taux de conformité maintenance</li>
              <li>• {machines.filter(m => m.status === 'in-stock').length} machines en stock</li>
              <li>• {maintenanceRecords.filter(r => r.status === 'scheduled').length} maintenances programmées</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Finances</h3>
            <ul className="space-y-1 text-blue-100">
              <li>• {totalRevenue.toLocaleString()} XOF revenus total</li>
              <li>• {monthlyRevenue.toLocaleString()} XOF/mois récurrent</li>
              <li>• {(monthlyRevenue * 12).toLocaleString()} XOF projection annuelle</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}