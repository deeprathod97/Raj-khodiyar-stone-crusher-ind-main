import React from 'react';
import { FileText, DollarSign, TrendingUp, Truck, Plus, Eye, Users, FileSpreadsheet, ClipboardList } from 'lucide-react';
import { Entry } from '../types';

interface DashboardProps {
  entries: Entry[];
  onNavigate: (view: 'dashboard' | 'add' | 'view' | 'bills' | 'payments' | 'customers' | 'loading-pass' | 'export') => void;
}

export default function Dashboard({ entries, onNavigate }: DashboardProps) {
  const totalEntries = entries.length;
  const totalAmount = entries.reduce((sum, entry) => sum + entry.totalAmount, 0);
  const totalPaid = entries.reduce((sum, entry) => sum + entry.paidAmount, 0);
  const totalPending = totalAmount - totalPaid;
  const totalWeight = entries.reduce((sum, entry) => sum + entry.netVajan, 0);

  const todayEntries = entries.filter(entry => {
    const today = new Date().toDateString();
    const entryDate = new Date(entry.date).toDateString();
    return today === entryDate;
  });

  const recentEntries = entries
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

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

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">રાજ ખોડિયાર સ્ટોન ક્રશર</h2>
        <p className="text-lg text-gray-600">મેથાલી ની ધારે</p>
        <p className="text-sm text-gray-500">આજની તારીખ: {new Date().toLocaleDateString('gu-IN')}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ કાપશી</p>
              <p className="text-3xl font-bold text-blue-600">{totalEntries}</p>
              <p className="text-xs text-gray-500">આજે: {todayEntries.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ વજન</p>
              <p className="text-3xl font-bold text-green-600">{totalWeight.toFixed(2)}</p>
              <p className="text-xs text-gray-500">ટન</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Truck className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ રકમ</p>
              <p className="text-3xl font-bold text-orange-600">₹{totalAmount.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500">મળેલ: ₹{totalPaid.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">બાકી રકમ</p>
              <p className="text-3xl font-bold text-red-600">₹{totalPending.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500">પેમેન્ટ બાકી</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <DollarSign className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-4">ક્વિક એક્શન</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
          <button
            onClick={() => onNavigate('add')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-orange-300 hover:border-orange-500 hover:bg-orange-50 transition-colors"
          >
            <Plus className="h-6 w-6 text-orange-500" />
            <span className="font-medium text-gray-900">નવું કાપશી ઉમેરો</span>
          </button>
          <button
            onClick={() => onNavigate('view')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Eye className="h-6 w-6 text-blue-500" />
            <span className="font-medium text-gray-900">કાપશી જોવો</span>
          </button>
          <button
            onClick={() => onNavigate('bills')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-green-300 hover:border-green-500 hover:bg-green-50 transition-colors"
          >
            <FileText className="h-6 w-6 text-green-500" />
            <span className="font-medium text-gray-900">બિલ બનાવો</span>
          </button>
          <button
            onClick={() => onNavigate('payments')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-purple-300 hover:border-purple-500 hover:bg-purple-50 transition-colors"
          >
            <DollarSign className="h-6 w-6 text-purple-500" />
            <span className="font-medium text-gray-900">પેમેન્ટ ટ્રેક કરો</span>
          </button>
          <button
            onClick={() => onNavigate('customers')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-indigo-300 hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
          >
            <Users className="h-6 w-6 text-indigo-500" />
            <span className="font-medium text-gray-900">કસ્ટમર મેનેજ કરો</span>
          </button>
          <button
            onClick={() => onNavigate('loading-pass')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <ClipboardList className="h-6 w-6 text-blue-500" />
            <span className="font-medium text-gray-900">લોડિંગ પાસ</span>
          </button>
          <button
            onClick={() => onNavigate('export')}
            className="flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-teal-300 hover:border-teal-500 hover:bg-teal-50 transition-colors"
          >
            <FileSpreadsheet className="h-6 w-6 text-teal-500" />
            <span className="font-medium text-gray-900">Excel Export</span>
          </button>
        </div>
      </div>

      {/* Recent Entries */}
      {recentEntries.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">તાજેતરની એન્ટ્રીઓ</h3>
            <button
              onClick={() => onNavigate('view')}
              className="text-orange-500 hover:text-orange-600 font-medium"
            >
              બધી જોવો →
            </button>
          </div>
          <div className="space-y-4">
            {recentEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        બિલ નંબર: {entry.billNumber}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        પાર્ટી: {entry.partyName} | વાહન: {entry.vahanNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalAmount.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.netVajan} ટન
                      </p>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(entry.paymentStatus)}`}>
                      {getStatusText(entry.paymentStatus)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}