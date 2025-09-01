import React, { useState } from 'react';
import { Plus, Search, Calendar, Clock, CheckCircle, AlertCircle, User, Wrench } from 'lucide-react';
import { maintenanceRecords as initialRecords, machines, customers, spareParts } from '../data/mockData';
import { MaintenanceRecord } from '../types';

export default function Maintenance() {
  const [records, setRecords] = useState(initialRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredRecords = records.filter(record => {
    const customer = customers.find(c => c.id === record.customerId);
    const machine = machines.find(m => m.id === record.machineId);
    const matchesSearch = customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         machine?.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: MaintenanceRecord['status']) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: MaintenanceRecord['status']) => {
    switch (status) {
      case 'scheduled': return Calendar;
      case 'in-progress': return Clock;
      case 'completed': return CheckCircle;
      case 'overdue': return AlertCircle;
      default: return Clock;
    }
  };

  const getStatusText = (status: MaintenanceRecord['status']) => {
    switch (status) {
      case 'scheduled': return 'Programmé';
      case 'in-progress': return 'En Cours';
      case 'completed': return 'Terminé';
      case 'overdue': return 'En Retard';
      default: return status;
    }
  };

  const handleAddRecord = (recordData: Omit<MaintenanceRecord, 'id'>) => {
    const newRecord: MaintenanceRecord = {
      ...recordData,
      id: Date.now().toString(),
    };
    setRecords([...records, newRecord]);
    setShowAddForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Planning de Maintenance</h1>
          <p className="text-gray-600 mt-1">Programmation et suivi des interventions (cycle de 3 mois)</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Programmer Maintenance</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher par client ou machine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="scheduled">Programmé</option>
            <option value="in-progress">En Cours</option>
            <option value="completed">Terminé</option>
            <option value="overdue">En Retard</option>
          </select>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { status: 'scheduled', label: 'Programmées', color: 'bg-blue-500' },
          { status: 'in-progress', label: 'En Cours', color: 'bg-yellow-500' },
          { status: 'completed', label: 'Terminées', color: 'bg-green-500' },
          { status: 'overdue', label: 'En Retard', color: 'bg-red-500' },
        ].map((stat) => {
          const count = records.filter(r => r.status === stat.status).length;
          return (
            <div key={stat.status} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                </div>
                <div className={`p-2 rounded-full ${stat.color}`}>
                  <Wrench className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Maintenance Records */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Interventions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Machine</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Prévue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Technicien</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRecords.map((record) => {
                const customer = customers.find(c => c.id === record.customerId);
                const machine = machines.find(m => m.id === record.machineId);
                const StatusIcon = getStatusIcon(record.status);
                
                return (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{customer?.name}</div>
                      <div className="text-sm text-gray-500 capitalize">{customer?.type}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{machine?.model}</div>
                      <div className="text-xs text-gray-500">{machine?.serialNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.scheduledDate.toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{record.technician || 'Non assigné'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {getStatusText(record.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">Modifier</button>
                      {record.status === 'scheduled' && (
                        <button className="text-green-600 hover:text-green-900">Démarrer</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Maintenance Modal */}
      {showAddForm && (
        <MaintenanceModal
          onSave={handleAddRecord}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}

interface MaintenanceModalProps {
  onSave: (record: Omit<MaintenanceRecord, 'id'>) => void;
  onCancel: () => void;
}

function MaintenanceModal({ onSave, onCancel }: MaintenanceModalProps) {
  const [formData, setFormData] = useState({
    customerId: '',
    machineId: '',
    scheduledDate: new Date().toISOString().split('T')[0],
    technician: '',
    notes: '',
  });

  const availableCustomers = customers.filter(customer => 
    machines.some(machine => machine.customerId === customer.id && machine.status === 'installed')
  );

  const availableMachines = machines.filter(machine => 
    machine.customerId === formData.customerId && machine.status === 'installed'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const record: Omit<MaintenanceRecord, 'id'> = {
      customerId: formData.customerId,
      machineId: formData.machineId,
      scheduledDate: new Date(formData.scheduledDate),
      status: 'scheduled',
      technician: formData.technician || undefined,
      notes: formData.notes || undefined,
      partsUsed: [],
    };

    onSave(record);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full mx-4 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Programmer une Maintenance</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
            <select
              value={formData.customerId}
              onChange={(e) => setFormData({ ...formData, customerId: e.target.value, machineId: '' })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Sélectionner un client</option>
              {availableCustomers.map(customer => (
                <option key={customer.id} value={customer.id}>{customer.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Machine</label>
            <select
              value={formData.machineId}
              onChange={(e) => setFormData({ ...formData, machineId: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={!formData.customerId}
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Prévue</label>
            <input
              type="date"
              value={formData.scheduledDate}
              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Technicien</label>
            <input
              type="text"
              value={formData.technician}
              onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Nom du technicien"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Notes sur la maintenance..."
            />
          </div>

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
              Programmer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}