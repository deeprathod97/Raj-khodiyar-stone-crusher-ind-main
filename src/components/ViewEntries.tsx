import React, { useState } from 'react';
import { CreditCard as Edit, Trash2, Search, Filter, Eye, Download, Phone } from 'lucide-react';
import { Entry } from '../types';

interface ViewEntriesProps {
  entries: Entry[];
  onEdit: (entry: Entry) => void;
  onDelete: (id: string) => void;
}

export default function ViewEntries({ entries, onEdit, onDelete }: ViewEntriesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'partial' | 'paid'>('all');
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = 
      entry.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.vahanNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || entry.paymentStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const sortedEntries = filteredEntries.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'text-green-700 bg-green-100';
      case 'partial':
        return 'text-yellow-700 bg-yellow-100';
      default:
        return 'text-red-700 bg-red-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'ચુકતે';
      case 'partial':
        return 'અર્ધું';
      default:
        return 'બાકી';
    }
  };

  const handleDelete = (id: string, billNumber: string) => {
    if (window.confirm(`શું તમે ખરેખર બિલ નંબર ${billNumber} ને ડિલીટ કરવા માંગો છો?`)) {
      onDelete(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">બધી કાપશી જોવો</h2>
          <div className="text-sm text-gray-500">
            કુલ એન્ટ્રીઓ: {filteredEntries.length}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="બિલ નંબર, પાર્ટી કે વાહન નંબર શોધો..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'pending' | 'partial' | 'paid')}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="all">બધા</option>
              <option value="pending">બાકી</option>
              <option value="partial">અર્ધું</option>
              <option value="paid">ચુકતે</option>
            </select>
          </div>
        </div>

        {/* Entries List */}
        {sortedEntries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">કોઈ એન્ટ્રી મળી નથી</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedEntries.map((entry) => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">બિલ: {entry.billNumber}</p>
                      <p className="text-sm text-gray-600">તારીખ: {new Date(entry.date).toLocaleDateString('gu-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entry.partyName}</p>
                      <p className="text-sm text-gray-600">વાહન: {entry.vahanNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalAmount.toLocaleString('en-IN')}
                      </p>
                      <p className="text-sm text-gray-600">{entry.netVajan} ટન</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(entry.paymentStatus)}`}>
                      {getStatusText(entry.paymentStatus)}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedEntry(entry)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        title="વિગત જોવો"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onEdit(entry)}
                        className="p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
                        title="એડિટ કરો"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id, entry.billNumber)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        title="ડિલીટ કરો"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">કાપશીની વિગત</h3>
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
                  <p className="text-sm font-medium text-gray-900">બિલ નંબર</p>
                  <p className="text-sm text-gray-600">{selectedEntry.billNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">તારીખ</p>
                  <p className="text-sm text-gray-600">{new Date(selectedEntry.date).toLocaleDateString('gu-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પાર્ટીનું નામ</p>
                  <p className="text-sm text-gray-600">{selectedEntry.partyName}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">મોબાઈલ નંબર</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm text-gray-600">{selectedEntry.partyMobile}</p>
                    <a 
                      href={`tel:${selectedEntry.partyMobile}`}
                      className="p-1 text-green-600 hover:bg-green-100 rounded"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">સરનામું</p>
                  <p className="text-sm text-gray-600">{selectedEntry.address || 'N/A'}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">વાહન નંબર</p>
                  <p className="text-sm text-gray-600">{selectedEntry.vahanNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">માલ (mm)</p>
                  <p className="text-sm text-gray-600">{selectedEntry.maal}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">ભાવ પર ટન</p>
                  <p className="text-sm text-gray-600">₹{selectedEntry.bhavParTone}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">માપ (બ્રાસ)</p>
                  <p className="text-sm text-gray-600">{selectedEntry.mapa}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">રોયલ્ટી નંબર</p>
                  <p className="text-sm text-gray-600">{selectedEntry.royaltiNumber || 'N/A'}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">રોયલ્ટી પર ટન</p>
                  <p className="text-sm text-gray-600">₹{selectedEntry.royaltiTone}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">ભરેલ વજન</p>
                  <p className="text-sm text-gray-600">{selectedEntry.bharelVajan} ટન</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">ખાલી વજન</p>
                  <p className="text-sm text-gray-600">{selectedEntry.khaliVajan} ટન</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">નેટ વજન</p>
                  <p className="text-sm text-gray-600 font-semibold">{selectedEntry.netVajan} ટન</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કુલ રકમ</p>
                  <p className="text-lg font-bold text-green-600">₹{selectedEntry.totalAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પેમેન્ટ સ્ટેટસ</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedEntry.paymentStatus)}`}>
                    {getStatusText(selectedEntry.paymentStatus)}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">મળેલ રકમ</p>
                  <p className="text-sm text-gray-600">₹{selectedEntry.paidAmount.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => onEdit(selectedEntry)}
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