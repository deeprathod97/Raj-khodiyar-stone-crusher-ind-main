import React, { useState } from 'react';
import { Fuel, Plus, CreditCard as Edit, Trash2, Search, Filter, Eye, FileText } from 'lucide-react';
import { FuelEntry } from '../types';

interface FuelManagementProps {
  fuelEntries: FuelEntry[];
  onAddFuelEntry: (entry: Omit<FuelEntry, 'id' | 'createdAt'>) => void;
  onUpdateFuelEntry: (entry: FuelEntry) => void;
  onDeleteFuelEntry: (id: string) => void;
}

export default function FuelManagement({ 
  fuelEntries, 
  onAddFuelEntry, 
  onUpdateFuelEntry, 
  onDeleteFuelEntry 
}: FuelManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'petrol' | 'diesel'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<FuelEntry | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<FuelEntry | null>(null);
  const [formData, setFormData] = useState({
    slipNumber: '',
    petrolPumpName: '',
    fuelType: 'diesel' as 'petrol' | 'diesel',
    totalLiters: 0,
    pricePerLiter: 0,
    totalAmount: 0,
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const filteredEntries = fuelEntries.filter(entry => {
    const matchesSearch = 
      entry.slipNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.petrolPumpName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || entry.fuelType === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const sortedEntries = filteredEntries.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const totalAmount = formData.totalLiters * formData.pricePerLiter;
    
    if (editingEntry) {
      onUpdateFuelEntry({
        ...editingEntry,
        ...formData,
        totalAmount,
      });
      setEditingEntry(null);
    } else {
      onAddFuelEntry({
        ...formData,
        totalAmount,
      });
    }
    
    setFormData({
      slipNumber: '',
      petrolPumpName: '',
      fuelType: 'diesel',
      totalLiters: 0,
      pricePerLiter: 0,
      totalAmount: 0,
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
    setShowAddForm(false);
  };

  const handleEdit = (entry: FuelEntry) => {
    setEditingEntry(entry);
    setFormData({
      slipNumber: entry.slipNumber,
      petrolPumpName: entry.petrolPumpName,
      fuelType: entry.fuelType,
      totalLiters: entry.totalLiters,
      pricePerLiter: entry.pricePerLiter,
      totalAmount: entry.totalAmount,
      date: entry.date,
      notes: entry.notes || '',
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingEntry(null);
    setFormData({
      slipNumber: '',
      petrolPumpName: '',
      fuelType: 'diesel',
      totalLiters: 0,
      pricePerLiter: 0,
      totalAmount: 0,
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
  };

  const handleDelete = (id: string, slipNumber: string) => {
    if (window.confirm(`શું તમે ખરેખર ફ્યુઅલ સ્લિપ ${slipNumber} ને ડિલીટ કરવા માંગો છો?`)) {
      onDeleteFuelEntry(id);
    }
  };

  const generateFuelSlipPDF = (entry: FuelEntry) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const slipHTML = `
      <!DOCTYPE html>
      <html lang="gu">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ફ્યુઅલ સ્લિપ - ${entry.slipNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
          }
          .slip-container {
            max-width: 600px;
            margin: 0 auto;
            border: 2px solid #333;
            padding: 20px;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }
          .company-name {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 5px;
          }
          .slip-title {
            font-size: 20px;
            font-weight: bold;
            margin-top: 10px;
          }
          .details-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .details-table th,
          .details-table td {
            border: 1px solid #333;
            padding: 8px;
            text-align: left;
          }
          .details-table th {
            background-color: #f0f0f0;
            font-weight: bold;
          }
          .total-section {
            text-align: right;
            margin-top: 20px;
            font-size: 18px;
            font-weight: bold;
          }
          @media print {
            body { margin: 0; padding: 10px; }
            .slip-container { border: 2px solid #000; }
          }
        </style>
      </head>
      <body>
        <div class="slip-container">
          <div class="header">
            <div class="company-name">રાજ ખોડિયાર સ્ટોન ક્રશર</div>
            <div>મેથાલી ની ધારે | મોબાઈલ: 9737468847</div>
            <div class="slip-title">ફ્યુઅલ સ્લિપ</div>
          </div>

          <table class="details-table">
            <tr>
              <th>સ્લિપ નંબર</th>
              <td>${entry.slipNumber}</td>
            </tr>
            <tr>
              <th>તારીખ</th>
              <td>${new Date(entry.date).toLocaleDateString('gu-IN')}</td>
            </tr>
            <tr>
              <th>પેટ્રોલ પંપ</th>
              <td>${entry.petrolPumpName}</td>
            </tr>
            <tr>
              <th>ફ્યુઅલ પ્રકાર</th>
              <td>${entry.fuelType === 'petrol' ? 'પેટ્રોલ' : 'ડીઝલ'}</td>
            </tr>
            <tr>
              <th>કુલ લીટર</th>
              <td>${entry.totalLiters} લીટર</td>
            </tr>
            <tr>
              <th>પર લીટર ભાવ</th>
              <td>₹${entry.pricePerLiter}</td>
            </tr>
            ${entry.notes ? `
            <tr>
              <th>નોંધ</th>
              <td>${entry.notes}</td>
            </tr>
            ` : ''}
          </table>

          <div class="total-section">
            <div>કુલ રકમ: ₹${entry.totalAmount.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            window.print();
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(slipHTML);
    printWindow.document.close();
  };

  const totalFuelAmount = fuelEntries.reduce((sum, entry) => sum + entry.totalAmount, 0);
  const totalLiters = fuelEntries.reduce((sum, entry) => sum + entry.totalLiters, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ ફ્યુઅલ રકમ</p>
              <p className="text-2xl font-bold text-blue-600">₹{totalFuelAmount.toLocaleString('en-IN')}</p>
            </div>
            <Fuel className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ લીટર</p>
              <p className="text-2xl font-bold text-green-600">{totalLiters}</p>
            </div>
            <Fuel className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ એન્ટ્રીઓ</p>
              <p className="text-2xl font-bold text-orange-600">{fuelEntries.length}</p>
            </div>
            <FileText className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Fuel className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">ફ્યુઅલ મેનેજમેન્ટ</h2>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>નવી ફ્યુઅલ એન્ટ્રી</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="સ્લિપ નંબર કે પેટ્રોલ પંપ શોધો..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'petrol' | 'diesel')}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="all">બધા</option>
              <option value="petrol">પેટ્રોલ</option>
              <option value="diesel">ડીઝલ</option>
            </select>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingEntry ? 'ફ્યુઅલ એન્ટ્રી એડિટ કરો' : 'નવી ફ્યુઅલ એન્ટ્રી ઉમેરો'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    સ્લિપ નંબર *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slipNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, slipNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="સ્લિપ નંબર દાખલ કરો"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    તારીખ *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    પેટ્રોલ પંપનું નામ *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.petrolPumpName}
                    onChange={(e) => setFormData(prev => ({ ...prev, petrolPumpName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="પેટ્રોલ પંપનું નામ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ફ્યુઅલ પ્રકાર *
                  </label>
                  <select
                    value={formData.fuelType}
                    onChange={(e) => setFormData(prev => ({ ...prev, fuelType: e.target.value as 'petrol' | 'diesel' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="diesel">ડીઝલ</option>
                    <option value="petrol">પેટ્રોલ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    કુલ લીટર *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.totalLiters}
                    onChange={(e) => setFormData(prev => ({ ...prev, totalLiters: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="કુલ લીટર"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    પર લીટર ભાવ (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.pricePerLiter}
                    onChange={(e) => setFormData(prev => ({ ...prev, pricePerLiter: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="પર લીટર ભાવ"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    નોંધ
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="વધારાની નોંધ"
                    rows={3}
                  />
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
                  કુલ રકમ: ₹{(formData.totalLiters * formData.pricePerLiter).toLocaleString('en-IN')}
                </p>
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
                  {editingEntry ? 'અપડેટ કરો' : 'સેવ કરો'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Fuel Entries List */}
        {sortedEntries.length === 0 ? (
          <div className="text-center py-12">
            <Fuel className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">કોઈ ફ્યુઅલ એન્ટ્રી મળી નથી</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedEntries.map((entry) => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">સ્લિપ: {entry.slipNumber}</p>
                      <p className="text-sm text-gray-600">તારીખ: {new Date(entry.date).toLocaleDateString('gu-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entry.petrolPumpName}</p>
                      <p className="text-sm text-gray-600">
                        {entry.fuelType === 'petrol' ? 'પેટ્રોલ' : 'ડીઝલ'} - {entry.totalLiters} લીટર
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalAmount.toLocaleString('en-IN')}
                      </p>
                      <p className="text-sm text-gray-600">₹{entry.pricePerLiter}/લીટર</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedEntry(entry)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="વિગત જોવો"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => generateFuelSlipPDF(entry)}
                      className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                      title="પ્રિન્ટ કરો"
                    >
                      <FileText className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleEdit(entry)}
                      className="p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
                      title="એડિટ કરો"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id, entry.slipNumber)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="ડિલીટ કરો"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fuel Entry Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">ફ્યુઅલ એન્ટ્રીની વિગત</h3>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">સ્લિપ નંબર</p>
                  <p className="text-sm text-gray-600">{selectedEntry.slipNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">તારીખ</p>
                  <p className="text-sm text-gray-600">{new Date(selectedEntry.date).toLocaleDateString('gu-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પેટ્રોલ પંપ</p>
                  <p className="text-sm text-gray-600">{selectedEntry.petrolPumpName}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">ફ્યુઅલ પ્રકાર</p>
                  <p className="text-sm text-gray-600">{selectedEntry.fuelType === 'petrol' ? 'પેટ્રોલ' : 'ડીઝલ'}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કુલ લીટર</p>
                  <p className="text-sm text-gray-600 font-semibold">{selectedEntry.totalLiters} લીટર</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પર લીટર ભાવ</p>
                  <p className="text-sm text-gray-600">₹{selectedEntry.pricePerLiter}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કુલ રકમ</p>
                  <p className="text-lg font-bold text-green-600">₹{selectedEntry.totalAmount.toLocaleString('en-IN')}</p>
                </div>
              </div>
              {selectedEntry.notes && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">નોંધ</p>
                  <p className="text-sm text-gray-600">{selectedEntry.notes}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => generateFuelSlipPDF(selectedEntry)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>પ્રિન્ટ કરો</span>
              </button>
              <button
                onClick={() => handleEdit(selectedEntry)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Edit className="h-4 w-4" />
                <span>એડિટ કરો</span>
              </button>
              <button
                onClick={() => setSelectedEntry(null)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                બંધ કરો
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}