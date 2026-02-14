import React, { useState, useEffect } from 'react';
import { Plus, FileText, DollarSign, Download, CreditCard as Edit, Trash2, Home, Calculator, Users, FileSpreadsheet, Truck } from 'lucide-react';
import Dashboard from './components/Dashboard';
import AddEntry from './components/AddEntry';
import ViewEntries from './components/ViewEntries';
import BillGeneration from './components/BillGeneration';
import PaymentTracker from './components/PaymentTracker';
import CustomerManagement from './components/CustomerManagement';
import LoadingPassManagement from './components/LoadingPassManagement';
import ExcelExport from './components/ExcelExport';
import PWAInstall from './components/PWAInstall';
import MaterialRateManagement from './components/MaterialRateManagement';
import FuelManagement from './components/FuelManagement';
import WorkerManagement from './components/WorkerManagement';
import { Entry, Customer, LoadingPass, MaterialRate, FuelEntry, Worker, WorkerAttendance, WorkerAdvance } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'add' | 'view' | 'bills' | 'payments' | 'customers' | 'loading-pass' | 'material-rates' | 'fuel' | 'workers' | 'export'>('dashboard');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingPasses, setLoadingPasses] = useState<LoadingPass[]>([]);
  const [materialRates, setMaterialRates] = useState<MaterialRate[]>([]);
  const [fuelEntries, setFuelEntries] = useState<FuelEntry[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [workerAttendance, setWorkerAttendance] = useState<WorkerAttendance[]>([]);
  const [workerAdvances, setWorkerAdvances] = useState<WorkerAdvance[]>([]);
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const savedEntries = localStorage.getItem('stonecrrusher_entries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }

    const savedCustomers = localStorage.getItem('stonecrusher_customers');
    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    }

    const savedLoadingPasses = localStorage.getItem('stonecrusher_loading_passes');
    if (savedLoadingPasses) {
      setLoadingPasses(JSON.parse(savedLoadingPasses));
    }

    const savedMaterialRates = localStorage.getItem('stonecrusher_material_rates');
    if (savedMaterialRates) {
      setMaterialRates(JSON.parse(savedMaterialRates));
    }

    const savedFuelEntries = localStorage.getItem('stonecrusher_fuel_entries');
    if (savedFuelEntries) {
      setFuelEntries(JSON.parse(savedFuelEntries));
    }

    const savedWorkers = localStorage.getItem('stonecrusher_workers');
    if (savedWorkers) {
      setWorkers(JSON.parse(savedWorkers));
    }

    const savedWorkerAttendance = localStorage.getItem('stonecrusher_worker_attendance');
    if (savedWorkerAttendance) {
      setWorkerAttendance(JSON.parse(savedWorkerAttendance));
    }

    const savedWorkerAdvances = localStorage.getItem('stonecrusher_worker_advances');
    if (savedWorkerAdvances) {
      setWorkerAdvances(JSON.parse(savedWorkerAdvances));
    }
    // Online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const saveEntry = (entry: Omit<Entry, 'id' | 'createdAt'>) => {
    const newEntry: Entry = {
      ...entry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem('stonecrrusher_entries', JSON.stringify(updatedEntries));
  };

  const updateEntry = (updatedEntry: Entry) => {
    const updatedEntries = entries.map(entry => 
      entry.id === updatedEntry.id ? updatedEntry : entry
    );
    setEntries(updatedEntries);
    localStorage.setItem('stonecrrusher_entries', JSON.stringify(updatedEntries));
    setEditingEntry(null);
  };

  const addCustomer = (customer: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedCustomers = [...customers, newCustomer];
    setCustomers(updatedCustomers);
    localStorage.setItem('stonecrusher_customers', JSON.stringify(updatedCustomers));
  };

  const updateCustomer = (updatedCustomer: Customer) => {
    const updatedCustomers = customers.map(customer => 
      customer.id === updatedCustomer.id ? updatedCustomer : customer
    );
    setCustomers(updatedCustomers);
    localStorage.setItem('stonecrusher_customers', JSON.stringify(updatedCustomers));
  };

  const addLoadingPass = (pass: Omit<LoadingPass, 'id' | 'createdAt'>) => {
    const newPass: LoadingPass = {
      ...pass,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedPasses = [...loadingPasses, newPass];
    setLoadingPasses(updatedPasses);
    localStorage.setItem('stonecrusher_loading_passes', JSON.stringify(updatedPasses));
  };

  const updateLoadingPass = (updatedPass: LoadingPass) => {
    const updatedPasses = loadingPasses.map(pass => 
      pass.id === updatedPass.id ? updatedPass : pass
    );
    setLoadingPasses(updatedPasses);
    localStorage.setItem('stonecrusher_loading_passes', JSON.stringify(updatedPasses));
  };

  const addMaterialRate = (rate: Omit<MaterialRate, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newRate: MaterialRate = {
      ...rate,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedRates = [...materialRates, newRate];
    setMaterialRates(updatedRates);
    localStorage.setItem('stonecrusher_material_rates', JSON.stringify(updatedRates));
  };

  const updateMaterialRate = (updatedRate: MaterialRate) => {
    const updatedRates = materialRates.map(rate => 
      rate.id === updatedRate.id ? updatedRate : rate
    );
    setMaterialRates(updatedRates);
    localStorage.setItem('stonecrusher_material_rates', JSON.stringify(updatedRates));
  };

  const deleteMaterialRate = (id: string) => {
    const updatedRates = materialRates.filter(rate => rate.id !== id);
    setMaterialRates(updatedRates);
    localStorage.setItem('stonecrusher_material_rates', JSON.stringify(updatedRates));
  };

  const addFuelEntry = (entry: Omit<FuelEntry, 'id' | 'createdAt'>) => {
    const newEntry: FuelEntry = {
      ...entry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedEntries = [...fuelEntries, newEntry];
    setFuelEntries(updatedEntries);
    localStorage.setItem('stonecrusher_fuel_entries', JSON.stringify(updatedEntries));
  };

  const updateFuelEntry = (updatedEntry: FuelEntry) => {
    const updatedEntries = fuelEntries.map(entry => 
      entry.id === updatedEntry.id ? updatedEntry : entry
    );
    setFuelEntries(updatedEntries);
    localStorage.setItem('stonecrusher_fuel_entries', JSON.stringify(updatedEntries));
  };

  const deleteFuelEntry = (id: string) => {
    const updatedEntries = fuelEntries.filter(entry => entry.id !== id);
    setFuelEntries(updatedEntries);
    localStorage.setItem('stonecrusher_fuel_entries', JSON.stringify(updatedEntries));
  };

  const addWorker = (worker: Omit<Worker, 'id' | 'createdAt'>) => {
    const newWorker: Worker = {
      ...worker,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedWorkers = [...workers, newWorker];
    setWorkers(updatedWorkers);
    localStorage.setItem('stonecrusher_workers', JSON.stringify(updatedWorkers));
  };

  const updateWorker = (updatedWorker: Worker) => {
    const updatedWorkers = workers.map(worker => 
      worker.id === updatedWorker.id ? updatedWorker : worker
    );
    setWorkers(updatedWorkers);
    localStorage.setItem('stonecrusher_workers', JSON.stringify(updatedWorkers));
  };

  const deleteWorker = (id: string) => {
    const updatedWorkers = workers.filter(worker => worker.id !== id);
    setWorkers(updatedWorkers);
    localStorage.setItem('stonecrusher_workers', JSON.stringify(updatedWorkers));
  };

  const addWorkerAttendance = (attendance: Omit<WorkerAttendance, 'id' | 'createdAt'>) => {
    const newAttendance: WorkerAttendance = {
      ...attendance,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedAttendance = [...workerAttendance, newAttendance];
    setWorkerAttendance(updatedAttendance);
    localStorage.setItem('stonecrusher_worker_attendance', JSON.stringify(updatedAttendance));
  };

  const addWorkerAdvance = (advance: Omit<WorkerAdvance, 'id' | 'createdAt'>) => {
    const newAdvance: WorkerAdvance = {
      ...advance,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedAdvances = [...workerAdvances, newAdvance];
    setWorkerAdvances(updatedAdvances);
    localStorage.setItem('stonecrusher_worker_advances', JSON.stringify(updatedAdvances));
  };

  const deleteLoadingPass = (id: string) => {
    const updatedPasses = loadingPasses.filter(pass => pass.id !== id);
    setLoadingPasses(updatedPasses);
    localStorage.setItem('stonecrusher_loading_passes', JSON.stringify(updatedPasses));
  };

  const deleteCustomer = (id: string) => {
    const updatedCustomers = customers.filter(customer => customer.id !== id);
    setCustomers(updatedCustomers);
    localStorage.setItem('stonecrusher_customers', JSON.stringify(updatedCustomers));
  };

  const deleteEntry = (id: string) => {
    const updatedEntries = entries.filter(entry => entry.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem('stonecrrusher_entries', JSON.stringify(updatedEntries));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'add':
        return (
          <AddEntry 
            onSave={saveEntry} 
            onCancel={() => setCurrentView('dashboard')}
            editingEntry={editingEntry}
            onUpdate={updateEntry}
            customers={customers}
            materialRates={materialRates}
          />
        );
      case 'view':
        return (
          <ViewEntries 
            entries={entries}
            onEdit={(entry) => {
              setEditingEntry(entry);
              setCurrentView('add');
            }}
            onDelete={deleteEntry}
          />
        );
      case 'bills':
        return <BillGeneration entries={entries} />;
      case 'payments':
        return <PaymentTracker entries={entries} onUpdateEntry={updateEntry} />;
      case 'customers':
        return (
          <CustomerManagement 
            customers={customers}
            onAddCustomer={addCustomer}
            onUpdateCustomer={updateCustomer}
            onDeleteCustomer={deleteCustomer}
          />
        );
      case 'loading-pass':
        return (
          <LoadingPassManagement 
            loadingPasses={loadingPasses}
            customers={customers}
            onAddLoadingPass={addLoadingPass}
            onUpdateLoadingPass={updateLoadingPass}
            onDeleteLoadingPass={deleteLoadingPass}
          />
        );
      case 'export':
        return (
          <ExcelExport 
            entries={entries} 
            customers={customers} 
            loadingPasses={loadingPasses}
            materialRates={materialRates}
            fuelEntries={fuelEntries}
            workers={workers}
            workerAttendance={workerAttendance}
            workerAdvances={workerAdvances}
          />
        );
      case 'material-rates':
        return (
          <MaterialRateManagement 
            materialRates={materialRates}
            onAddMaterialRate={addMaterialRate}
            onUpdateMaterialRate={updateMaterialRate}
            onDeleteMaterialRate={deleteMaterialRate}
          />
        );
      case 'fuel':
        return (
          <FuelManagement 
            fuelEntries={fuelEntries}
            onAddFuelEntry={addFuelEntry}
            onUpdateFuelEntry={updateFuelEntry}
            onDeleteFuelEntry={deleteFuelEntry}
          />
        );
      case 'workers':
        return (
          <WorkerManagement 
            workers={workers}
            workerAttendance={workerAttendance}
            workerAdvances={workerAdvances}
            onAddWorker={addWorker}
            onUpdateWorker={updateWorker}
            onDeleteWorker={deleteWorker}
            onAddAttendance={addWorkerAttendance}
            onAddAdvance={addWorkerAdvance}
          />
        );
      default:
        return <Dashboard entries={entries} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      <PWAInstall />
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 rounded-lg">
                <Calculator className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">રાજ ખોડિયાર સ્ટોન ઈન્ડસ્ટ્રીઝ</h1>
                <div className="flex items-center space-x-4">
                  <p className="text-sm text-gray-600">સાયલા | મોબાઈલ: 9737468847</p>
                  <p className="text-sm text-gray-600">GST:-24OZRXW4K1F11Z</p>
                  <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${
                    isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span>{isOnline ? 'ઓનલાઇન' : 'ઓફલાઇન'}</span>
                  </div>
                </div>
              </div>
            </div>
            <nav className="hidden lg:flex space-x-2">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'dashboard' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Home className="h-5 w-5" />
                <span>ડેશબોર્ડ</span>
              </button>
              <button
                onClick={() => {
                  setEditingEntry(null);
                  setCurrentView('add');
                }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'add' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Plus className="h-5 w-5" />
                <span>નવું કપશી</span>
              </button>
              <button
                onClick={() => setCurrentView('view')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'view' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <FileText className="h-5 w-5" />
                <span>કપશી જોવો</span>
              </button>
              <button
                onClick={() => setCurrentView('bills')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'bills' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Download className="h-5 w-5" />
                <span>બિલ બનાવો</span>
              </button>
              <button
                onClick={() => setCurrentView('payments')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'payments' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <DollarSign className="h-5 w-5" />
                <span>પેમેન્ટ</span>
              </button>
              <button
                onClick={() => setCurrentView('customers')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'customers' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Users className="h-5 w-5" />
                <span>કસ્ટમર</span>
              </button>
              <button
                onClick={() => setCurrentView('loading-pass')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'loading-pass' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Truck className="h-5 w-5" />
                <span>લોડિંગ પાસ</span>
              </button>
              <button
                onClick={() => setCurrentView('material-rates')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'material-rates' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Calculator className="h-5 w-5" />
                <span>માલ રેટ</span>
              </button>
              <button
                onClick={() => setCurrentView('fuel')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'fuel' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Calculator className="h-5 w-5" />
                <span>ફ્યુઅલ</span>
              </button>
              <button
                onClick={() => setCurrentView('workers')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'workers' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <Users className="h-5 w-5" />
                <span>મજૂર</span>
              </button>
              <button
                onClick={() => setCurrentView('export')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'export' 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <FileSpreadsheet className="h-5 w-5" />
                <span>Export</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="lg:hidden bg-white border-b">
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'dashboard' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">ડેશબોર્ડ</span>
          </button>
          <button
            onClick={() => {
              setEditingEntry(null);
              setCurrentView('add');
            }}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'add' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Plus className="h-5 w-5" />
            <span className="text-xs">કપશી</span>
          </button>
          <button
            onClick={() => setCurrentView('view')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'view' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <FileText className="h-5 w-5" />
            <span className="text-xs">જોવો</span>
          </button>
          <button
            onClick={() => setCurrentView('bills')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'bills' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Download className="h-5 w-5" />
            <span className="text-xs">બિલ</span>
          </button>
          <button
            onClick={() => setCurrentView('customers')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'customers' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Users className="h-5 w-5" />
            <span className="text-xs">કસ્ટમર</span>
          </button>
        </div>
        <div className="grid grid-cols-5 gap-1 px-2 py-2 border-t">
          <button
            onClick={() => setCurrentView('payments')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'payments' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <DollarSign className="h-5 w-5" />
            <span className="text-xs">પેમેન્ટ</span>
          </button>
          <button
            onClick={() => setCurrentView('loading-pass')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'loading-pass' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Truck className="h-5 w-5" />
            <span className="text-xs">લોડિંગ પાસ</span>
          </button>
          <button
            onClick={() => setCurrentView('material-rates')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'material-rates' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Calculator className="h-5 w-5" />
            <span className="text-xs">માલ રેટ</span>
          </button>
          <button
            onClick={() => setCurrentView('fuel')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'fuel' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Calculator className="h-5 w-5" />
            <span className="text-xs">ફ્યુઅલ</span>
          </button>
          <button
            onClick={() => setCurrentView('workers')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'workers' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <Users className="h-5 w-5" />
            <span className="text-xs">મજૂર</span>
          </button>
        </div>
        <div className="grid grid-cols-1 gap-1 px-2 py-2 border-t">
          <button
            onClick={() => setCurrentView('export')}
            className={`flex-1 flex flex-col items-center space-y-1 py-2 rounded-lg transition-colors ${
              currentView === 'export' ? 'bg-orange-500 text-white' : 'text-gray-600'
            }`}
          >
            <FileSpreadsheet className="h-5 w-5" />
            <span className="text-xs">Export</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;