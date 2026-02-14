import React, { useState } from 'react';
import { Settings, Plus, CreditCard as Edit, Trash2, Search } from 'lucide-react';
import { MaterialRate } from '../types';

interface MaterialRateManagementProps {
  materialRates: MaterialRate[];
  onAddMaterialRate: (rate: Omit<MaterialRate, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateMaterialRate: (rate: MaterialRate) => void;
  onDeleteMaterialRate: (id: string) => void;
}

export default function MaterialRateManagement({ 
  materialRates, 
  onAddMaterialRate, 
  onUpdateMaterialRate, 
  onDeleteMaterialRate 
}: MaterialRateManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingRate, setEditingRate] = useState<MaterialRate | null>(null);
  const [formData, setFormData] = useState({
    materialSize: '',
    ratePerTon: 0,
    royaltyPerTon: 0,
  });

  const filteredRates = materialRates.filter(rate =>
    rate.materialSize.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingRate) {
      onUpdateMaterialRate({
        ...editingRate,
        ...formData,
        updatedAt: new Date().toISOString(),
      });
      setEditingRate(null);
    } else {
      onAddMaterialRate(formData);
    }
    
    setFormData({
      materialSize: '',
      ratePerTon: 0,
      royaltyPerTon: 0,
    });
    setShowAddForm(false);
  };

  const handleEdit = (rate: MaterialRate) => {
    setEditingRate(rate);
    setFormData({
      materialSize: rate.materialSize,
      ratePerTon: rate.ratePerTon,
      royaltyPerTon: rate.royaltyPerTon,
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingRate(null);
    setFormData({
      materialSize: '',
      ratePerTon: 0,
      royaltyPerTon: 0,
    });
  };

  const handleDelete = (id: string, materialSize: string) => {
    if (window.confirm(`શું તમે ખરેખર ${materialSize} માલનો રેટ ડિલીટ કરવા માંગો છો?`)) {
      onDeleteMaterialRate(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-500 p-2 rounded-lg">
              <Settings className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">માલ પર ટન ભાવ મેનેજમેન્ટ</h2>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>નવો રેટ</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="માલનો સાઈઝ શોધો..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingRate ? 'રેટ એડિટ કરો' : 'નવો રેટ ઉમેરો'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    માલનો સાઈઝ (mm) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.materialSize}
                    onChange={(e) => setFormData(prev => ({ ...prev, materialSize: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="જેમ કે: 20mm, 40mm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ભાવ પર ટન (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.ratePerTon}
                    onChange={(e) => setFormData(prev => ({ ...prev, ratePerTon: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="ટન દીઠ ભાવ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    રોયલ્ટી પર ટન (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.royaltyPerTon}
                    onChange={(e) => setFormData(prev => ({ ...prev, royaltyPerTon: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="રોયલ્ટી ટન દીઠ"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  રદ કરો
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {editingRate ? 'અપડેટ કરો' : 'સેવ કરો'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Rates List */}
        {filteredRates.length === 0 ? (
          <div className="text-center py-12">
            <Settings className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">કોઈ રેટ મળ્યો નથી</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRates.map((rate) => (
              <div key={rate.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-900 text-lg">{rate.materialSize}</h3>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleEdit(rate)}
                      className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                      title="એડિટ કરો"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(rate.id, rate.materialSize)}
                      className="p-1 text-red-600 hover:bg-red-100 rounded"
                      title="ડિલીટ કરો"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">ભાવ પર ટન:</span>
                    <span className="font-medium">₹{rate.ratePerTon}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">રોયલ્ટી પર ટન:</span>
                    <span className="font-medium">₹{rate.royaltyPerTon}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-600">કુલ પર ટન:</span>
                    <span className="font-bold text-green-600">₹{rate.ratePerTon + rate.royaltyPerTon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}