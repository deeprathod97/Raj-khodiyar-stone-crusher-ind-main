import React, { useState } from 'react';
import { Truck, Plus, CreditCard as Edit, Trash2, Search, Filter, Eye, FileText, CheckCircle, Clock, XCircle } from 'lucide-react';
import { LoadingPass, Customer } from '../types';

interface LoadingPassManagementProps {
  loadingPasses: LoadingPass[];
  customers: Customer[];
  onAddLoadingPass: (pass: Omit<LoadingPass, 'id' | 'createdAt'>) => void;
  onUpdateLoadingPass: (pass: LoadingPass) => void;
  onDeleteLoadingPass: (id: string) => void;
}

export default function LoadingPassManagement({ 
  loadingPasses, 
  customers,
  onAddLoadingPass, 
  onUpdateLoadingPass, 
  onDeleteLoadingPass 
}: LoadingPassManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPass, setEditingPass] = useState<LoadingPass | null>(null);
  const [selectedPass, setSelectedPass] = useState<LoadingPass | null>(null);
  const [formData, setFormData] = useState({
    passNumber: '',
    partyName: '',
    partyMobile: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    maal: '',
    vahanNumber: '',
    targetTonnage: 0,
    actualTonnage: 0,
    rate: 0,
    totalAmount: 0,
    status: 'pending' as 'pending' | 'completed' | 'cancelled',
    notes: '',
  });

  const filteredPasses = loadingPasses.filter(pass => {
    const matchesSearch = 
      pass.passNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.vahanNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || pass.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const sortedPasses = filteredPasses.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-700 bg-green-100';
      case 'cancelled':
        return 'text-red-700 bg-red-100';
      default:
        return 'text-yellow-700 bg-yellow-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'પૂર્ણ';
      case 'cancelled':
        return 'રદ';
      default:
        return 'બાકી';
    }
  };

  const handleCustomerSelect = (customerId: string) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setFormData(prev => ({
        ...prev,
        partyName: customer.name,
        partyMobile: customer.mobile,
        address: customer.address,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const totalAmount = formData.actualTonnage * formData.rate;
    
    if (editingPass) {
      onUpdateLoadingPass({
        ...editingPass,
        ...formData,
        totalAmount,
      });
      setEditingPass(null);
    } else {
      onAddLoadingPass({
        ...formData,
        totalAmount,
      });
    }
    
    setFormData({
      passNumber: '',
      partyName: '',
      partyMobile: '',
      address: '',
      date: new Date().toISOString().split('T')[0],
      maal: '',
      vahanNumber: '',
      targetTonnage: 0,
      actualTonnage: 0,
      rate: 0,
      totalAmount: 0,
      status: 'pending',
      notes: '',
    });
    setShowAddForm(false);
  };

  const handleEdit = (pass: LoadingPass) => {
    setEditingPass(pass);
    setFormData({
      passNumber: pass.passNumber,
      partyName: pass.partyName,
      partyMobile: pass.partyMobile,
      address: pass.address,
      date: pass.date,
      maal: pass.maal,
      vahanNumber: pass.vahanNumber,
      targetTonnage: pass.targetTonnage,
      actualTonnage: pass.actualTonnage,
      rate: pass.rate,
      totalAmount: pass.totalAmount,
      status: pass.status,
      notes: pass.notes || '',
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingPass(null);
    setFormData({
      passNumber: '',
      partyName: '',
      partyMobile: '',
      address: '',
      date: new Date().toISOString().split('T')[0],
      maal: '',
      vahanNumber: '',
      targetTonnage: 0,
      actualTonnage: 0,
      rate: 0,
      totalAmount: 0,
      status: 'pending',
      notes: '',
    });
  };

  const handleDelete = (id: string, passNumber: string) => {
    if (window.confirm(`શું તમે ખરેખર લોડિંગ પાસ ${passNumber} ને ડિલીટ કરવા માંગો છો?`)) {
      onDeleteLoadingPass(id);
    }
  };

  const generateLoadingPassPDF = (pass: LoadingPass) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const passHTML = `
      <!DOCTYPE html>
      <html lang="gu">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>લોડિંગ પાસ - ${pass.passNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
          }
          .pass-container {
            max-width: 800px;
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
          .company-details {
            font-size: 14px;
            margin-bottom: 10px;
          }
          .pass-title {
            font-size: 20px;
            font-weight: bold;
            margin-top: 10px;
          }
          .pass-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
          }
          .pass-info div {
            flex: 1;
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
          .footer {
            margin-top: 40px;
            text-align: center;
            border-top: 1px solid #333;
            padding-top: 15px;
          }
          @media print {
            body { margin: 0; padding: 10px; }
            .pass-container { border: 2px solid #000; }
          }
        </style>
      </head>
      <body>
        <div class="pass-container">
          <div class="header">
            <div class="company-name">રાજ ખોડિયાર સ્ટોન ક્રશર</div>
            <div class="company-details">
              મેથાલી ની ધારે<br>
              મોબાઈલ: 9737468847
            </div>
            <div class="pass-title">લોડિંગ પાસ</div>
          </div>

          <div class="pass-info">
            <div>
              <strong>પાસ નંબર:</strong> ${pass.passNumber}<br>
              <strong>તારીખ:</strong> ${new Date(pass.date).toLocaleDateString('gu-IN')}
            </div>
            <div>
              <strong>પાર્ટી:</strong> ${pass.partyName}<br>
              <strong>મોબાઈલ:</strong> ${pass.partyMobile}<br>
              ${pass.address ? `<strong>સરનામું:</strong> ${pass.address}<br>` : ''}
            </div>
          </div>

          <table class="details-table">
            <tr>
              <th>વાહન નંબર</th>
              <td>${pass.vahanNumber}</td>
              <th>માલ (mm)</th>
              <td>${pass.maal}</td>
            </tr>
            <tr>
              <th>લક્ષ્ય ટનેજ</th>
              <td>${pass.targetTonnage} ટન</td>
              <th>વાસ્તવિક ટનેજ</th>
              <td>${pass.actualTonnage} ટન</td>
            </tr>
            <tr>
              <th>દર પર ટન (₹)</th>
              <td>${pass.rate}</td>
              <th>સ્ટેટસ</th>
              <td>${getStatusText(pass.status)}</td>
            </tr>
            ${pass.notes ? `
            <tr>
              <th>નોંધ</th>
              <td colspan="3">${pass.notes}</td>
            </tr>
            ` : ''}
          </table>

          <div class="total-section">
            <div>કુલ રકમ: ₹${pass.totalAmount.toLocaleString('en-IN')}</div>
          </div>

          <div class="footer">
            <p>આભાર!</p>
            <p><strong>રાજ ખોડિયાર સ્ટોન ક્રશર</strong></p>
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

    printWindow.document.write(passHTML);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">લોડિંગ પાસ મેનેજમેન્ટ</h2>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>નવો લોડિંગ પાસ</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="પાસ નંબર, પાર્ટી કે વાહન નંબર શોધો..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'pending' | 'completed' | 'cancelled')}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="all">બધા</option>
              <option value="pending">બાકી</option>
              <option value="completed">પૂર્ણ</option>
              <option value="cancelled">રદ</option>
            </select>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingPass ? 'લોડિંગ પાસ એડિટ કરો' : 'નવો લોડિંગ પાસ ઉમેરો'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    પાસ નંબર *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.passNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, passNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="પાસ નંબર દાખલ કરો"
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
                    કસ્ટમર પસંદ કરો
                  </label>
                  <select
                    onChange={(e) => handleCustomerSelect(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">કસ્ટમર પસંદ કરો (વૈકલ્પિક)</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name} - {customer.mobile}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    પાર્ટીનું નામ *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.partyName}
                    onChange={(e) => setFormData(prev => ({ ...prev, partyName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="પાર્ટીનું નામ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    મોબાઈલ નંબર *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.partyMobile}
                    onChange={(e) => setFormData(prev => ({ ...prev, partyMobile: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="મોબાઈલ નંબર"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    સરનામું
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="સરનામું"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    માલ (mm) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.maal}
                    onChange={(e) => setFormData(prev => ({ ...prev, maal: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="માલનો સાઈઝ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    વાહન નંબર *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.vahanNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, vahanNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="વાહન નંબર"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    લક્ષ્ય ટનેજ *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.targetTonnage}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetTonnage: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="લક્ષ્ય ટનેજ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    વાસ્તવિક ટનેજ
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.actualTonnage}
                    onChange={(e) => setFormData(prev => ({ ...prev, actualTonnage: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="વાસ્તવિક ટનેજ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    દર પર ટન (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.rate}
                    onChange={(e) => setFormData(prev => ({ ...prev, rate: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="દર પર ટન"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    સ્ટેટસ
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'pending' | 'completed' | 'cancelled' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="pending">બાકી</option>
                    <option value="completed">પૂર્ણ</option>
                    <option value="cancelled">રદ</option>
                  </select>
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
                  {editingPass ? 'અપડેટ કરો' : 'સેવ કરો'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Loading Passes List */}
        {sortedPasses.length === 0 ? (
          <div className="text-center py-12">
            <Truck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">કોઈ લોડિંગ પાસ મળ્યો નથી</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedPasses.map((pass) => (
              <div key={pass.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">પાસ: {pass.passNumber}</p>
                      <p className="text-sm text-gray-600">તારીખ: {new Date(pass.date).toLocaleDateString('gu-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{pass.partyName}</p>
                      <p className="text-sm text-gray-600">વાહન: {pass.vahanNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {pass.actualTonnage || pass.targetTonnage} ટન
                      </p>
                      <p className="text-sm text-gray-600">₹{pass.totalAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(pass.status)}
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pass.status)}`}>
                        {getStatusText(pass.status)}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedPass(pass)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        title="વિગત જોવો"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => generateLoadingPassPDF(pass)}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                        title="પ્રિન્ટ કરો"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(pass)}
                        className="p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
                        title="એડિટ કરો"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(pass.id, pass.passNumber)}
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

      {/* Loading Pass Detail Modal */}
      {selectedPass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">લોડિંગ પાસની વિગત</h3>
              <button
                onClick={() => setSelectedPass(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પાસ નંબર</p>
                  <p className="text-sm text-gray-600">{selectedPass.passNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">તારીખ</p>
                  <p className="text-sm text-gray-600">{new Date(selectedPass.date).toLocaleDateString('gu-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">પાર્ટીનું નામ</p>
                  <p className="text-sm text-gray-600">{selectedPass.partyName}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">મોબાઈલ નંબર</p>
                  <p className="text-sm text-gray-600">{selectedPass.partyMobile}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">સરનામું</p>
                  <p className="text-sm text-gray-600">{selectedPass.address || 'N/A'}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">વાહન નંબર</p>
                  <p className="text-sm text-gray-600">{selectedPass.vahanNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">માલ (mm)</p>
                  <p className="text-sm text-gray-600">{selectedPass.maal}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">લક્ષ્ય ટનેજ</p>
                  <p className="text-sm text-gray-600">{selectedPass.targetTonnage} ટન</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">વાસ્તવિક ટનેજ</p>
                  <p className="text-sm text-gray-600 font-semibold">{selectedPass.actualTonnage} ટન</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">દર પર ટન</p>
                  <p className="text-sm text-gray-600">₹{selectedPass.rate}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કુલ રકમ</p>
                  <p className="text-lg font-bold text-green-600">₹{selectedPass.totalAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">સ્ટેટસ</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedPass.status)}
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedPass.status)}`}>
                      {getStatusText(selectedPass.status)}
                    </span>
                  </div>
                </div>
              </div>
              {selectedPass.notes && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">નોંધ</p>
                  <p className="text-sm text-gray-600">{selectedPass.notes}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => generateLoadingPassPDF(selectedPass)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>પ્રિન્ટ કરો</span>
              </button>
              <button
                onClick={() => handleEdit(selectedPass)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Edit className="h-4 w-4" />
                <span>એડિટ કરો</span>
              </button>
              <button
                onClick={() => setSelectedPass(null)}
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