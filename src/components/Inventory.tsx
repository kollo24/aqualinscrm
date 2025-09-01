import React, { useState } from 'react';
import { Plus, Search, Package, AlertTriangle, Wrench, Truck } from 'lucide-react';
import { machines as initialMachines, spareParts as initialSpareParts, customers } from '../data/mockData';
import { Machine, SparePart } from '../types';

export default function Inventory() {
  const [machines, setMachines] = useState(initialMachines);
  const [spareParts, setSpareParts] = useState(initialSpareParts);
  const [activeTab, setActiveTab] = useState<'machines' | 'parts'>('machines');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMachines = machines.filter(machine =>
    machine.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    machine.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSpareParts = spareParts.filter(part =>
    part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    part.partNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Machine['status']) => {
    switch (status) {
      case 'in-stock': return 'bg-green-100 text-green-800';
      case 'installed': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: Machine['status']) => {
    switch (status) {
      case 'in-stock': return 'En Stock';
      case 'installed': return 'Installé';
      case 'maintenance': return 'Maintenance';
      default: return status;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventaire</h1>
          <p className="text-gray-600 mt-1">Gestion des machines et pièces détachées</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors">
            <Plus className="h-5 w-5" />
            <span>Ajouter Article</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('machines')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'machines'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Package className="h-4 w-4" />
                <span>Machines</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {machines.length}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('parts')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'parts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Wrench className="h-4 w-4" />
                <span>Pièces Détachées</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {spareParts.length}
                </span>
              </div>
            </button>
          </nav>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder={`Rechercher ${activeTab === 'machines' ? 'machines' : 'pièces détachées'}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'machines' ? (
            <div className="space-y-4">
              {/* Machines Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-800 font-semibold">En Stock</p>
                      <p className="text-2xl font-bold text-green-600">
                        {machines.filter(m => m.status === 'in-stock').length}
                      </p>
                    </div>
                    <Package className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-800 font-semibold">Installées</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {machines.filter(m => m.status === 'installed').length}
                      </p>
                    </div>
                    <Truck className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-800 font-semibold">Maintenance</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {machines.filter(m => m.status === 'maintenance').length}
                      </p>
                    </div>
                    <Wrench className="h-8 w-8 text-orange-600" />
                  </div>
                </div>
              </div>

              {/* Machines Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMachines.map((machine) => {
                  const customer = machine.customerId ? customers.find(c => c.id === machine.customerId) : null;
                  
                  return (
                    <div key={machine.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">{machine.model}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(machine.status)}`}>
                          {getStatusText(machine.status)}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600">
                        <p><span className="font-medium">S/N:</span> {machine.serialNumber}</p>
                        {machine.location && (
                          <p><span className="font-medium">Localisation:</span> {machine.location}</p>
                        )}
                        {customer && (
                          <p><span className="font-medium">Client:</span> {customer.name}</p>
                        )}
                        {machine.nextMaintenance && (
                          <p><span className="font-medium">Prochaine maintenance:</span> {machine.nextMaintenance.toLocaleDateString('fr-FR')}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Low Stock Alert */}
              {spareParts.some(part => part.quantity <= part.minQuantity) && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-red-800">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-medium">Alerte Stock Faible</span>
                  </div>
                  <p className="text-red-700 text-sm mt-1">
                    Certaines pièces sont en rupture de stock ou proche du minimum requis.
                  </p>
                </div>
              )}

              {/* Spare Parts Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pièce</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Référence</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Min Requis</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Coût Unitaire</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fournisseur</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredSpareParts.map((part) => {
                      const isLowStock = part.quantity <= part.minQuantity;
                      
                      return (
                        <tr key={part.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm font-medium text-gray-900">{part.name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{part.partNumber}</td>
                          <td className="px-4 py-4 text-sm text-gray-900 font-semibold">{part.quantity}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{part.minQuantity}</td>
                          <td className="px-4 py-4 text-sm text-gray-900">{part.unitCost.toLocaleString()} XOF</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{part.supplier}</td>
                          <td className="px-4 py-4 text-sm">
                            {isLowStock ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Stock Faible
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                En Stock
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}