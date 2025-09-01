import React, { useState } from 'react';
import { Plus, Search, CreditCard, Calendar, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';
import { subscriptions as initialSubscriptions, customers, machines, planOptions } from '../data/mockData';
import { Subscription } from '../types';

export default function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredSubscriptions = subscriptions.filter(subscription => {
    const customer = customers.find(c => c.id === subscription.customerId);
    return customer?.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddSubscription = (subscriptionData: Omit<Subscription, 'id'>) => {
    const newSubscription: Subscription = {
      ...subscriptionData,
      id: Date.now().toString(),
    };
    setSubscriptions([...subscriptions, newSubscription]);
    setShowAddForm(false);
  };

  const getStatusColor = (status: Subscription['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Subscription['status']) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'expired': return XCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Abonnements</h1>
          <p className="text-gray-600 mt-1">Gérez les plans et abonnements de vos clients</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Nouvel Abonnement</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Rechercher par nom de client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Plan Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {planOptions.map((plan) => {
          const planSubs = subscriptions.filter(sub => sub.planType === plan.months.toString());
          const revenue = planSubs.reduce((total, sub) => total + sub.monthlyRate, 0);
          
          return (
            <div key={plan.months} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Plan {plan.months} mois</h3>
                <CreditCard className="h-5 w-5 text-blue-600" />
              </div>
              <div className="space-y-2">
                <p className="text-2xl font-bold text-blue-600">{planSubs.length}</p>
                <p className="text-sm text-gray-600">abonnements actifs</p>
                <p className="text-lg font-semibold text-gray-900">{revenue.toLocaleString()} XOF/mois</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subscriptions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Liste des Abonnements</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarif Mensuel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Période</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Machine</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSubscriptions.map((subscription) => {
                const customer = customers.find(c => c.id === subscription.customerId);
                const machine = machines.find(m => m.id === subscription.machineId);
                const StatusIcon = getStatusIcon(subscription.status);
                
                return (
                  <tr key={subscription.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{customer?.name}</div>
                        <div className="text-sm text-gray-500 capitalize">{customer?.type}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {subscription.planType} mois
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{subscription.monthlyRate.toLocaleString()} XOF</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{subscription.startDate.toLocaleDateString('fr-FR')} - {subscription.endDate.toLocaleDateString('fr-FR')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{machine?.model}</div>
                      <div className="text-xs text-gray-500">{machine?.serialNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(subscription.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {subscription.status === 'active' ? 'Actif' : subscription.status === 'expired' ? 'Expiré' : 'Annulé'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">Modifier</button>
                      <button className="text-red-600 hover:text-red-900">Suspendre</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subscription Modal */}
      {showAddForm && (
        <SubscriptionModal
          onSave={handleAddSubscription}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}

interface SubscriptionModalProps {
  onSave: (subscription: Omit<Subscription, 'id'>) => void;
  onCancel: () => void;
}

function SubscriptionModal({ onSave, onCancel }: SubscriptionModalProps) {
  const [formData, setFormData] = useState({
    customerId: '',
    planType: '12' as '12' | '36' | '60',
    startDate: new Date().toISOString().split('T')[0],
    machineId: '',
    installationPaid: false,
  });

  const selectedPlan = planOptions.find(plan => plan.months.toString() === formData.planType);
  const availableMachines = machines.filter(m => m.status === 'in-stock');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    const startDate = new Date(formData.startDate);
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + selectedPlan.months);

    const subscription: Omit<Subscription, 'id'> = {
      customerId: formData.customerId,
      planType: formData.planType,
      monthlyRate: selectedPlan.rate,
      startDate,
      endDate,
      machineId: formData.machineId,
      installationPaid: formData.installationPaid,
      status: 'active',
    };

    onSave(subscription);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full mx-4 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Nouvel Abonnement</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
            <select
              value={formData.customerId}
              onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Sélectionner un client</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>{customer.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
            <select
              value={formData.planType}
              onChange={(e) => setFormData({ ...formData, planType: e.target.value as '12' | '36' | '60' })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {planOptions.map(plan => (
                <option key={plan.months} value={plan.months.toString()}>
                  {plan.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date de Début</label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Machine</label>
            <select
              value={formData.machineId}
              onChange={(e) => setFormData({ ...formData, machineId: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Sélectionner une machine</option>
              {availableMachines.map(machine => (
                <option key={machine.id} value={machine.id}>
                  {machine.model} - {machine.serialNumber}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="installationPaid"
              checked={formData.installationPaid}
              onChange={(e) => setFormData({ ...formData, installationPaid: e.target.checked })}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="installationPaid" className="text-sm text-gray-700">
              Installation payée (50 000 XOF)
            </label>
          </div>

          {selectedPlan && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Résumé du Plan</h4>
              <div className="space-y-1 text-sm text-blue-800">
                <p>Durée: {selectedPlan.months} mois</p>
                <p>Tarif mensuel: {selectedPlan.rate.toLocaleString()} XOF</p>
                <p>Total: {(selectedPlan.rate * selectedPlan.months).toLocaleString()} XOF</p>
                <p>+ Installation: 50 000 XOF</p>
              </div>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Créer Abonnement
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface SubscriptionModalProps {
  onSave: (subscription: Omit<Subscription, 'id'>) => void;
  onCancel: () => void;
}