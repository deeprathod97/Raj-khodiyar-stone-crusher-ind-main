import React, { useState } from 'react';
import { DollarSign, CreditCard, AlertCircle, CheckCircle, Clock, Search, Filter } from 'lucide-react';
import { Entry } from '../types';

interface PaymentTrackerProps {
  entries: Entry[];
  onUpdateEntry: (entry: Entry) => void;
}

export default function PaymentTracker({ entries, onUpdateEntry }: PaymentTrackerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'partial' | 'paid'>('all');
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<number>(0);

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = 
      entry.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.vahanNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || entry.paymentStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const totalAmount = entries.reduce((sum, entry) => sum + entry.totalAmount, 0);
  const totalPaid = entries.reduce((sum, entry) => sum + entry.paidAmount, 0);
  const totalPending = totalAmount - totalPaid;

  const pendingEntries = entries.filter(entry => entry.paymentStatus === 'pending');
  const partialEntries = entries.filter(entry => entry.paymentStatus === 'partial');
  const paidEntries = entries.filter(entry => entry.paymentStatus === 'paid');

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'partial':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-red-600" />;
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

  const handlePaymentUpdate = (entry: Entry) => {
    setSelectedEntry(entry);
    setPaymentAmount(entry.paidAmount);
  };

  const savePayment = () => {
    if (!selectedEntry) return;

    const updatedEntry = {
      ...selectedEntry,
      paidAmount: paymentAmount,
      paymentStatus: paymentAmount >= selectedEntry.totalAmount 
        ? 'paid' as const
        : paymentAmount > 0 
          ? 'partial' as const 
          : 'pending' as const
    };

    onUpdateEntry(updatedEntry);
    setSelectedEntry(null);
    setPaymentAmount(0);
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ રકમ</p>
              <p className="text-2xl font-bold text-blue-600">₹{totalAmount.toLocaleString('en-IN')}</p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">મળેલ રકમ</p>
              <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString('en-IN')}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">બાકી રકમ</p>
              <p className="text-2xl font-bold text-red-600">₹{totalPending.toLocaleString('en-IN')}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">પેમેન્ટ દર</p>
              <p className="text-2xl font-bold text-orange-600">{totalAmount > 0 ? ((totalPaid / totalAmount) * 100).toFixed(1) : 0}%</p>
            </div>
            <CreditCard className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">પેમેન્ટ સ્ટેટસ સમરી</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
            <AlertCircle className="h-6 w-6 text-red-600" />
            <div>
              <p className="font-medium text-red-900">બાકી પેમેન્ટ</p>
              <p className="text-sm text-red-700">{pendingEntries.length} બિલ</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
            <Clock className="h-6 w-6 text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-900">અર્ધી પેમેન્ટ</p>
              <p className="text-sm text-yellow-700">{partialEntries.length} બિલ</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <p className="font-medium text-green-900">ચુકતી પેમેન્ટ</p>
              <p className="text-sm text-green-700">{paidEntries.length} બિલ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment List */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">પેમેન્ટ ટ્રેકર</h2>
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

        {/* Payment Entries */}
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12">
            <DollarSign className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">કોઈ એન્ટ્રી મળી નથી</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">બિલ: {entry.billNumber}</p>
                      <p className="text-sm text-gray-600">પાર્ટી: {entry.partyName}</p>
                      <p className="text-sm text-gray-600">તારીખ: {new Date(entry.date).toLocaleDateString('gu-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">કુલ રકમ: ₹{entry.totalAmount.toLocaleString('en-IN')}</p>
                      <p className="text-sm text-gray-600">મળેલ રકમ: ₹{entry.paidAmount.toLocaleString('en-IN')}</p>
                      <p className="text-sm font-medium text-red-600">બાકી રકમ: ₹{(entry.totalAmount - entry.paidAmount).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(entry.paymentStatus)}
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(entry.paymentStatus)}`}>
                        {getStatusText(entry.paymentStatus)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handlePaymentUpdate(entry)}
                      className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>પેમેન્ટ અપડેટ</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payment Update Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">પેમેન્ટ અપડેટ</h3>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">બિલ નંબર: {selectedEntry.billNumber}</p>
                <p className="text-sm text-gray-600">પાર્ટી: {selectedEntry.partyName}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-900">કુલ રકમ: ₹{selectedEntry.totalAmount.toLocaleString('en-IN')}</p>
                <p className="text-sm text-gray-600">હાલની મળેલ રકમ: ₹{selectedEntry.paidAmount.toLocaleString('en-IN')}</p>
                <p className="text-sm font-medium text-red-600">બાકી રકમ: ₹{(selectedEntry.totalAmount - selectedEntry.paidAmount).toLocaleString('en-IN')}</p>
              </div>

              <div>
                <label htmlFor="paymentAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  નવી મળેલ રકમ (₹)
                </label>
                <input
                  type="number"
                  id="paymentAmount"
                  min="0"
                  max={selectedEntry.totalAmount}
                  step="0.01"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="મળેલ રકમ દાખલ કરો"
                />
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
                  બાકી રહેશે: ₹{(selectedEntry.totalAmount - paymentAmount).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedEntry(null)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                રદ કરો
              </button>
              <button
                onClick={savePayment}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <CreditCard className="h-4 w-4" />
                <span>અપડેટ કરો</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}