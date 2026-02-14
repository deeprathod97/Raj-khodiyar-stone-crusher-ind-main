import React, { useState } from 'react';
import { Users, Plus, CreditCard as Edit, Trash2, Search, Eye, FileText, Calendar, DollarSign } from 'lucide-react';
import { Worker, WorkerAttendance, WorkerAdvance } from '../types';

interface WorkerManagementProps {
  workers: Worker[];
  workerAttendance: WorkerAttendance[];
  workerAdvances: WorkerAdvance[];
  onAddWorker: (worker: Omit<Worker, 'id' | 'createdAt'>) => void;
  onUpdateWorker: (worker: Worker) => void;
  onDeleteWorker: (id: string) => void;
  onAddAttendance: (attendance: Omit<WorkerAttendance, 'id' | 'createdAt'>) => void;
  onAddAdvance: (advance: Omit<WorkerAdvance, 'id' | 'createdAt'>) => void;
}

export default function WorkerManagement({ 
  workers,
  workerAttendance,
  workerAdvances,
  onAddWorker, 
  onUpdateWorker, 
  onDeleteWorker,
  onAddAttendance,
  onAddAdvance
}: WorkerManagementProps) {
  const [activeTab, setActiveTab] = useState<'workers' | 'attendance' | 'advances'>('workers');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddWorkerForm, setShowAddWorkerForm] = useState(false);
  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [showAdvanceForm, setShowAdvanceForm] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  
  const [workerFormData, setWorkerFormData] = useState({
    name: '',
    mobile: '',
    workType: '',
    monthlySalary: 0,
  });

  const [attendanceFormData, setAttendanceFormData] = useState({
    workerId: '',
    workerName: '',
    date: new Date().toISOString().split('T')[0],
    status: 'present' as 'present' | 'absent' | 'half-day',
    notes: '',
  });

  const [advanceFormData, setAdvanceFormData] = useState({
    workerId: '',
    workerName: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const filteredWorkers = workers.filter(worker =>
    worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    worker.mobile.includes(searchTerm) ||
    worker.workType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleWorkerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingWorker) {
      onUpdateWorker({
        ...editingWorker,
        ...workerFormData,
      });
      setEditingWorker(null);
    } else {
      onAddWorker(workerFormData);
    }
    
    setWorkerFormData({
      name: '',
      mobile: '',
      workType: '',
      monthlySalary: 0,
    });
    setShowAddWorkerForm(false);
  };

  const handleAttendanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAttendance(attendanceFormData);
    setAttendanceFormData({
      workerId: '',
      workerName: '',
      date: new Date().toISOString().split('T')[0],
      status: 'present',
      notes: '',
    });
    setShowAttendanceForm(false);
  };

  const handleAdvanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAdvance(advanceFormData);
    setAdvanceFormData({
      workerId: '',
      workerName: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
    setShowAdvanceForm(false);
  };

  const handleWorkerSelect = (workerId: string, formType: 'attendance' | 'advance') => {
    const worker = workers.find(w => w.id === workerId);
    if (worker) {
      if (formType === 'attendance') {
        setAttendanceFormData(prev => ({
          ...prev,
          workerId: worker.id,
          workerName: worker.name,
        }));
      } else {
        setAdvanceFormData(prev => ({
          ...prev,
          workerId: worker.id,
          workerName: worker.name,
        }));
      }
    }
  };

  const handleEditWorker = (worker: Worker) => {
    setEditingWorker(worker);
    setWorkerFormData({
      name: worker.name,
      mobile: worker.mobile,
      workType: worker.workType,
      monthlySalary: worker.monthlySalary,
    });
    setShowAddWorkerForm(true);
  };

  const handleDeleteWorker = (id: string, name: string) => {
    if (window.confirm(`શું તમે ખરેખર ${name} ને ડિલીટ કરવા માંગો છો?`)) {
      onDeleteWorker(id);
    }
  };

  const generateAttendanceSlip = (worker: Worker, month: string) => {
    const monthAttendance = workerAttendance.filter(att => 
      att.workerId === worker.id && 
      att.date.startsWith(month)
    );

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const slipHTML = `
      <!DOCTYPE html>
      <html lang="gu">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>હાજરી સ્લિપ - ${worker.name}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
          }
          .slip-container {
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
          .slip-title {
            font-size: 20px;
            font-weight: bold;
            margin-top: 10px;
          }
          .worker-info {
            margin-bottom: 20px;
            padding: 10px;
            background-color: #f0f0f0;
          }
          .attendance-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .attendance-table th,
          .attendance-table td {
            border: 1px solid #333;
            padding: 8px;
            text-align: center;
          }
          .attendance-table th {
            background-color: #e0e0e0;
            font-weight: bold;
          }
          .present { background-color: #d4edda; }
          .absent { background-color: #f8d7da; }
          .half-day { background-color: #fff3cd; }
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
            <div class="slip-title">હાજરી સ્લિપ</div>
          </div>

          <div class="worker-info">
            <p><strong>મજૂરનું નામ:</strong> ${worker.name}</p>
            <p><strong>મોબાઈલ:</strong> ${worker.mobile}</p>
            <p><strong>કામનો પ્રકાર:</strong> ${worker.workType}</p>
            <p><strong>માસિક પગાર:</strong> ₹${worker.monthlySalary.toLocaleString('en-IN')}</p>
            <p><strong>મહિનો:</strong> ${month}</p>
          </div>

          <table class="attendance-table">
            <thead>
              <tr>
                <th>તારીખ</th>
                <th>હાજરી</th>
                <th>નોંધ</th>
              </tr>
            </thead>
            <tbody>
              ${monthAttendance.map(att => `
                <tr class="${att.status === 'present' ? 'present' : att.status === 'absent' ? 'absent' : 'half-day'}">
                  <td>${new Date(att.date).toLocaleDateString('gu-IN')}</td>
                  <td>${att.status === 'present' ? 'હાજર' : att.status === 'absent' ? 'ગેરહાજર' : 'અર્ધો દિવસ'}</td>
                  <td>${att.notes || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div style="text-align: right; margin-top: 20px;">
            <p><strong>કુલ હાજર દિવસ:</strong> ${monthAttendance.filter(att => att.status === 'present').length}</p>
            <p><strong>કુલ ગેરહાજર દિવસ:</strong> ${monthAttendance.filter(att => att.status === 'absent').length}</p>
            <p><strong>અર્ધા દિવસ:</strong> ${monthAttendance.filter(att => att.status === 'half-day').length}</p>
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

  const generateAdvanceSlip = (advance: WorkerAdvance) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const slipHTML = `
      <!DOCTYPE html>
      <html lang="gu">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>મજૂર ઉધાર સ્લિપ - ${advance.workerName}</title>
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
          .amount-section {
            text-align: center;
            margin-top: 20px;
            font-size: 18px;
            font-weight: bold;
            border: 2px solid #333;
            padding: 15px;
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
            <div class="slip-title">મજૂર ઉધાર સ્લિપ</div>
          </div>

          <table class="details-table">
            <tr>
              <th>મજૂરનું નામ</th>
              <td>${advance.workerName}</td>
            </tr>
            <tr>
              <th>તારીખ</th>
              <td>${new Date(advance.date).toLocaleDateString('gu-IN')}</td>
            </tr>
            ${advance.notes ? `
            <tr>
              <th>નોંધ</th>
              <td>${advance.notes}</td>
            </tr>
            ` : ''}
          </table>

          <div class="amount-section">
            <div>ઉધાર રકમ: ₹${advance.amount.toLocaleString('en-IN')}</div>
          </div>

          <div style="margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 50px;">
            <div style="text-align: center;">
              <div style="border-top: 2px solid #333; margin-top: 50px; padding-top: 10px;">મજૂરની સહી</div>
            </div>
            <div style="text-align: center;">
              <div style="border-top: 2px solid #333; margin-top: 50px; padding-top: 10px;">કંપનીની સહી</div>
            </div>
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

  const getWorkerTotalAdvances = (workerId: string) => {
    return workerAdvances
      .filter(advance => advance.workerId === workerId)
      .reduce((sum, advance) => sum + advance.amount, 0);
  };

  const getWorkerAttendanceThisMonth = (workerId: string) => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    return workerAttendance.filter(att => 
      att.workerId === workerId && 
      att.date.startsWith(currentMonth)
    );
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex space-x-1 mb-6">
          <button
            onClick={() => setActiveTab('workers')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'workers' 
                ? 'bg-orange-500 text-white' 
                : 'text-gray-600 hover:bg-orange-100'
            }`}
          >
            મજૂર મેનેજમેન્ટ
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'attendance' 
                ? 'bg-orange-500 text-white' 
                : 'text-gray-600 hover:bg-orange-100'
            }`}
          >
            દૈનિક હાજરી
          </button>
          <button
            onClick={() => setActiveTab('advances')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'advances' 
                ? 'bg-orange-500 text-white' 
                : 'text-gray-600 hover:bg-orange-100'
            }`}
          >
            મજૂર ઉધાર
          </button>
        </div>

        {/* Workers Tab */}
        {activeTab === 'workers' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">મજૂર મેનેજમેન્ટ</h2>
              </div>
              <button
                onClick={() => setShowAddWorkerForm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>નવો મજૂર</span>
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="મજૂર શોધો..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Add Worker Form */}
            {showAddWorkerForm && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {editingWorker ? 'મજૂર એડિટ કરો' : 'નવો મજૂર ઉમેરો'}
                </h3>
                <form onSubmit={handleWorkerSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        મજૂરનું નામ *
                      </label>
                      <input
                        type="text"
                        required
                        value={workerFormData.name}
                        onChange={(e) => setWorkerFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="મજૂરનું નામ"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        મોબાઈલ નંબર *
                      </label>
                      <input
                        type="tel"
                        required
                        value={workerFormData.mobile}
                        onChange={(e) => setWorkerFormData(prev => ({ ...prev, mobile: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="મોબાઈલ નંબર"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        કામનો પ્રકાર *
                      </label>
                      <input
                        type="text"
                        required
                        value={workerFormData.workType}
                        onChange={(e) => setWorkerFormData(prev => ({ ...prev, workType: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="જેમ કે: ડ્રાઈવર, હેલ્પર, ઓપરેટર"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        માસિક પગાર (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={workerFormData.monthlySalary}
                        onChange={(e) => setWorkerFormData(prev => ({ ...prev, monthlySalary: parseFloat(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="માસિક પગાર"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddWorkerForm(false);
                        setEditingWorker(null);
                        setWorkerFormData({ name: '', mobile: '', workType: '', monthlySalary: 0 });
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      રદ કરો
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      {editingWorker ? 'અપડેટ કરો' : 'સેવ કરો'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Workers List */}
            {filteredWorkers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">કોઈ મજૂર મળ્યો નથી</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredWorkers.map((worker) => {
                  const totalAdvances = getWorkerTotalAdvances(worker.id);
                  const thisMonthAttendance = getWorkerAttendanceThisMonth(worker.id);
                  
                  return (
                    <div key={worker.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => setSelectedWorker(worker)}
                            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                            title="વિગત જોવો"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleEditWorker(worker)}
                            className="p-1 text-orange-600 hover:bg-orange-100 rounded"
                            title="એડિટ કરો"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteWorker(worker.id, worker.name)}
                            className="p-1 text-red-600 hover:bg-red-100 rounded"
                            title="ડિલીટ કરો"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-600">મોબાઈલ: {worker.mobile}</p>
                        <p className="text-gray-600">કામ: {worker.workType}</p>
                        <p className="text-gray-600">પગાર: ₹{worker.monthlySalary.toLocaleString('en-IN')}</p>
                        <p className="text-gray-600">આ મહિને હાજરી: {thisMonthAttendance.length} દિવસ</p>
                        <p className="text-red-600">કુલ ઉધાર: ₹{totalAdvances.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-green-500 p-2 rounded-lg">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">દૈનિક હાજરી</h2>
              </div>
              <button
                onClick={() => setShowAttendanceForm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>હાજરી ઉમેરો</span>
              </button>
            </div>

            {/* Add Attendance Form */}
            {showAttendanceForm && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">દૈનિક હાજરી ઉમેરો</h3>
                <form onSubmit={handleAttendanceSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        મજૂર પસંદ કરો *
                      </label>
                      <select
                        required
                        value={attendanceFormData.workerId}
                        onChange={(e) => handleWorkerSelect(e.target.value, 'attendance')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">મજૂર પસંદ કરો</option>
                        {workers.map((worker) => (
                          <option key={worker.id} value={worker.id}>
                            {worker.name} - {worker.workType}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        તારીખ *
                      </label>
                      <input
                        type="date"
                        required
                        value={attendanceFormData.date}
                        onChange={(e) => setAttendanceFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        હાજરી સ્ટેટસ *
                      </label>
                      <select
                        value={attendanceFormData.status}
                        onChange={(e) => setAttendanceFormData(prev => ({ ...prev, status: e.target.value as 'present' | 'absent' | 'half-day' }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="present">હાજર</option>
                        <option value="absent">ગેરહાજર</option>
                        <option value="half-day">અર્ધો દિવસ</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        નોંધ
                      </label>
                      <input
                        type="text"
                        value={attendanceFormData.notes}
                        onChange={(e) => setAttendanceFormData(prev => ({ ...prev, notes: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="વધારાની નોંધ"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAttendanceForm(false);
                        setAttendanceFormData({
                          workerId: '',
                          workerName: '',
                          date: new Date().toISOString().split('T')[0],
                          status: 'present',
                          notes: '',
                        });
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      રદ કરો
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      સેવ કરો
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Recent Attendance */}
            <div className="space-y-4">
              {workerAttendance
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 10)
                .map((attendance) => (
                  <div key={attendance.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{attendance.workerName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(attendance.date).toLocaleDateString('gu-IN')} - 
                          <span className={`ml-2 px-2 py-1 rounded text-xs ${
                            attendance.status === 'present' ? 'bg-green-100 text-green-800' :
                            attendance.status === 'absent' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {attendance.status === 'present' ? 'હાજર' : 
                             attendance.status === 'absent' ? 'ગેરહાજર' : 'અર્ધો દિવસ'}
                          </span>
                        </p>
                        {attendance.notes && (
                          <p className="text-sm text-gray-500">{attendance.notes}</p>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          const worker = workers.find(w => w.id === attendance.workerId);
                          if (worker) {
                            const month = attendance.date.slice(0, 7);
                            generateAttendanceSlip(worker, month);
                          }
                        }}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                        title="હાજરી સ્લિપ પ્રિન્ટ કરો"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Advances Tab */}
        {activeTab === 'advances' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-500 p-2 rounded-lg">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">મજૂર ઉધાર</h2>
              </div>
              <button
                onClick={() => setShowAdvanceForm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>ઉધાર ઉમેરો</span>
              </button>
            </div>

            {/* Add Advance Form */}
            {showAdvanceForm && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">મજૂર ઉધાર ઉમેરો</h3>
                <form onSubmit={handleAdvanceSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        મજૂર પસંદ કરો *
                      </label>
                      <select
                        required
                        value={advanceFormData.workerId}
                        onChange={(e) => handleWorkerSelect(e.target.value, 'advance')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">મજૂર પસંદ કરો</option>
                        {workers.map((worker) => (
                          <option key={worker.id} value={worker.id}>
                            {worker.name} - {worker.workType}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ઉધાર રકમ (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={advanceFormData.amount}
                        onChange={(e) => setAdvanceFormData(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="ઉધાર રકમ"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        તારીખ *
                      </label>
                      <input
                        type="date"
                        required
                        value={advanceFormData.date}
                        onChange={(e) => setAdvanceFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div className="md:col-span-2 lg:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        નોંધ
                      </label>
                      <textarea
                        value={advanceFormData.notes}
                        onChange={(e) => setAdvanceFormData(prev => ({ ...prev, notes: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="વધારાની નોંધ"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAdvanceForm(false);
                        setAdvanceFormData({
                          workerId: '',
                          workerName: '',
                          amount: 0,
                          date: new Date().toISOString().split('T')[0],
                          notes: '',
                        });
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      રદ કરો
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      સેવ કરો
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Recent Advances */}
            <div className="space-y-4">
              {workerAdvances
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 10)
                .map((advance) => (
                  <div key={advance.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{advance.workerName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(advance.date).toLocaleDateString('gu-IN')} - 
                          <span className="ml-2 font-bold text-red-600">
                            ₹{advance.amount.toLocaleString('en-IN')}
                          </span>
                        </p>
                        {advance.notes && (
                          <p className="text-sm text-gray-500">{advance.notes}</p>
                        )}
                      </div>
                      <button
                        onClick={() => generateAdvanceSlip(advance)}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                        title="ઉધાર સ્લિપ પ્રિન્ટ કરો"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Worker Detail Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">મજૂરની વિગત</h3>
              <button
                onClick={() => setSelectedWorker(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">નામ</p>
                  <p className="text-sm text-gray-600">{selectedWorker.name}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">મોબાઈલ નંબર</p>
                  <p className="text-sm text-gray-600">{selectedWorker.mobile}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કામનો પ્રકાર</p>
                  <p className="text-sm text-gray-600">{selectedWorker.workType}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">માસિક પગાર</p>
                  <p className="text-lg font-bold text-green-600">₹{selectedWorker.monthlySalary.toLocaleString('en-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">કુલ ઉધાર</p>
                  <p className="text-lg font-bold text-red-600">₹{getWorkerTotalAdvances(selectedWorker.id).toLocaleString('en-IN')}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">આ મહિને હાજરી</p>
                  <p className="text-sm text-gray-600">{getWorkerAttendanceThisMonth(selectedWorker.id).length} દિવસ</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {
                  const currentMonth = new Date().toISOString().slice(0, 7);
                  generateAttendanceSlip(selectedWorker, currentMonth);
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>હાજરી સ્લિપ</span>
              </button>
              <button
                onClick={() => handleEditWorker(selectedWorker)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Edit className="h-4 w-4" />
                <span>એડિટ કરો</span>
              </button>
              <button
                onClick={() => setSelectedWorker(null)}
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