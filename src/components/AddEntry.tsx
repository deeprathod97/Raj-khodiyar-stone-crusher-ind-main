import React, { useState, useEffect } from 'react';
import { Save, X, Calculator } from 'lucide-react';
import { Entry, Customer, MaterialRate } from '../types';

interface AddEntryProps {
  onSave: (entry: Omit<Entry, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  editingEntry?: Entry | null;
  onUpdate?: (entry: Entry) => void;
  customers: Customer[];
  materialRates: MaterialRate[];
}

export default function AddEntry({ onSave, onCancel, editingEntry, onUpdate, customers, materialRates }: AddEntryProps) {
  const [formData, setFormData] = useState({
    billNumber: '',
    partyMobile: '',
    partyName: '',
    date: new Date().toISOString().split('T')[0],
    maal: '',
    bhavParTone: 0,
    address: '',
    mapa: 0,
    royaltiNumber: '',
    royaltiTone: 0,
    vahanNumber: '',
    bharelVajan: 0,
    khaliVajan: 0,
    netVajan: 0,
    totalAmount: 0,
    paymentStatus: 'pending' as 'pending' | 'partial' | 'paid',
    paidAmount: 0,
  });

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedMaterialRate, setSelectedMaterialRate] = useState<MaterialRate | null>(null);

  useEffect(() => {
    if (editingEntry) {
      setFormData({
        billNumber: editingEntry.billNumber,
        partyMobile: editingEntry.partyMobile,
        partyName: editingEntry.partyName,
        date: editingEntry.date,
        maal: editingEntry.maal,
        bhavParTone: editingEntry.bhavParTone,
        address: editingEntry.address,
        mapa: editingEntry.mapa,
        royaltiNumber: editingEntry.royaltiNumber,
        royaltiTone: editingEntry.royaltiTone,
        vahanNumber: editingEntry.vahanNumber,
        bharelVajan: editingEntry.bharelVajan,
        khaliVajan: editingEntry.khaliVajan,
        netVajan: editingEntry.netVajan,
        totalAmount: editingEntry.totalAmount,
        paymentStatus: editingEntry.paymentStatus,
        paidAmount: editingEntry.paidAmount,
      });
    }
  }, [editingEntry]);

  useEffect(() => {
    // Auto-calculate net weight
    const netVajan = formData.bharelVajan - formData.khaliVajan;
    if (netVajan >= 0) {
      setFormData(prev => ({ ...prev, netVajan }));
    }
  }, [formData.bharelVajan, formData.khaliVajan]);

  useEffect(() => {
    // Auto-calculate total amount
    const totalAmount = (formData.netVajan * formData.bhavParTone) + (formData.netVajan * formData.royaltiTone);
    setFormData(prev => ({ ...prev, totalAmount }));
  }, [formData.netVajan, formData.bhavParTone, formData.royaltiTone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEntry && onUpdate) {
      onUpdate({
        ...editingEntry,
        ...formData,
      });
    } else {
      onSave(formData);
    }
    
    // Reset form
    setFormData({
      billNumber: '',
      partyMobile: '',
      partyName: '',
      date: new Date().toISOString().split('T')[0],
      maal: '',
      bhavParTone: 0,
      address: '',
      mapa: 0,
      royaltiNumber: '',
      royaltiTone: 0,
      vahanNumber: '',
      bharelVajan: 0,
      khaliVajan: 0,
      netVajan: 0,
      totalAmount: 0,
      paymentStatus: 'pending',
      paidAmount: 0,
    });
    
    onCancel();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleCustomerSelect = (customerId: string) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setSelectedCustomer(customer);
      setFormData(prev => ({
        ...prev,
        partyName: customer.name,
        partyMobile: customer.mobile,
        address: customer.address,
      }));
    } else {
      setSelectedCustomer(null);
    }
  };

  const handleMaterialRateSelect = (rateId: string) => {
    const rate = materialRates.find(r => r.id === rateId);
    if (rate) {
      setSelectedMaterialRate(rate);
      setFormData(prev => ({
        ...prev,
        maal: rate.materialSize,
        bhavParTone: rate.ratePerTon,
        royaltiTone: rate.royaltyPerTon,
      }));
    } else {
      setSelectedMaterialRate(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {editingEntry ? 'કાપશી એડિટ કરો' : 'નવું કાપશી ઉમેરો'}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">મૂળભૂત માહિતી</h3>
              
              <div>
                <label htmlFor="billNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  બિલ નંબર *
                </label>
                <input
                  type="text"
                  id="billNumber"
                  name="billNumber"
                  required
                  value={formData.billNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="બિલ નંબર દાખલ કરો"
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  તારીખ *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="partyName" className="block text-sm font-medium text-gray-700 mb-2">
                  પાર્ટીનું નામ *
                </label>
                <div className="space-y-2">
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
                <input
                  type="text"
                  id="partyName"
                  name="partyName"
                  required
                  value={formData.partyName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="પાર્ટીનું નામ દાખલ કરો"
                />
                </div>
              </div>

              <div>
                <label htmlFor="partyMobile" className="block text-sm font-medium text-gray-700 mb-2">
                  પાર્ટી મોબાઈલ નંબર *
                </label>
                <input
                  type="tel"
                  id="partyMobile"
                  name="partyMobile"
                  required
                  value={formData.partyMobile}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="મોબાઈલ નંબર દાખલ કરો"
                />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                  સરનામું
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="સરનામું દાખલ કરો"
                />
              </div>
            </div>

            {/* Material Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">માલની માહિતી</h3>
              
              <div>
                <label htmlFor="materialRate" className="block text-sm font-medium text-gray-700 mb-2">
                  માલનો રેટ પસંદ કરો (વૈકલ્પિક)
                </label>
                <select
                  onChange={(e) => handleMaterialRateSelect(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">માલનો રેટ પસંદ કરો</option>
                  {materialRates.map((rate) => (
                    <option key={rate.id} value={rate.id}>
                      {rate.materialSize} - ₹{rate.ratePerTon}/ટન (રોયલ્ટી: ₹{rate.royaltyPerTon}/ટન)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="maal" className="block text-sm font-medium text-gray-700 mb-2">
                  માલ (mm) *
                </label>
                <input
                  type="text"
                  id="maal"
                  name="maal"
                  required
                  value={formData.maal}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="માલનો સાઈઝ (mm)"
                />
              </div>

              <div>
                <label htmlFor="bhavParTone" className="block text-sm font-medium text-gray-700 mb-2">
                  ભાવ પર ટન (₹) *
                </label>
                <input
                  type="number"
                  id="bhavParTone"
                  name="bhavParTone"
                  required
                  min="0"
                  step="0.01"
                  value={formData.bhavParTone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="ટન દીઠ ભાવ"
                />
              </div>

              <div>
                <label htmlFor="mapa" className="block text-sm font-medium text-gray-700 mb-2">
                  માપ (બ્રાસ)
                </label>
                <input
                  type="number"
                  id="mapa"
                  name="mapa"
                  min="0"
                  step="0.01"
                  value={formData.mapa}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="માપ બ્રાસ માં"
                />
              </div>

              <div>
                <label htmlFor="royaltiNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  રોયલ્ટી નંબર
                </label>
                <input
                  type="text"
                  id="royaltiNumber"
                  name="royaltiNumber"
                  value={formData.royaltiNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="રોયલ્ટી નંબર"
                />
              </div>

              <div>
                <label htmlFor="royaltiTone" className="block text-sm font-medium text-gray-700 mb-2">
                  રોયલ્ટી પર ટન (₹)
                </label>
                <input
                  type="number"
                  id="royaltiTone"
                  name="royaltiTone"
                  min="0"
                  step="0.01"
                  value={formData.royaltiTone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="રોયલ્ટી ટન દીઠ"
                />
              </div>
            </div>

            {/* Weight Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">વજન અને વાહન</h3>
              
              <div>
                <label htmlFor="vahanNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  વાહન નંબર *
                </label>
                <input
                  type="text"
                  id="vahanNumber"
                  name="vahanNumber"
                  required
                  value={formData.vahanNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="વાહન નંબર દાખલ કરો"
                />
              </div>

              <div>
                <label htmlFor="bharelVajan" className="block text-sm font-medium text-gray-700 mb-2">
                  ભરેલ વજન (ટન) *
                </label>
                <input
                  type="number"
                  id="bharelVajan"
                  name="bharelVajan"
                  required
                  min="0"
                  step="0.01"
                  value={formData.bharelVajan}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="ભરેલ વજન"
                />
              </div>

              <div>
                <label htmlFor="khaliVajan" className="block text-sm font-medium text-gray-700 mb-2">
                  ખાલી વજન (ટન) *
                </label>
                <input
                  type="number"
                  id="khaliVajan"
                  name="khaliVajan"
                  required
                  min="0"
                  step="0.01"
                  value={formData.khaliVajan}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="ખાલી વજન"
                />
              </div>

              <div>
                <label htmlFor="netVajan" className="block text-sm font-medium text-gray-700 mb-2">
                  નેટ વજન (ટન)
                </label>
                <input
                  type="number"
                  id="netVajan"
                  name="netVajan"
                  min="0"
                  step="0.01"
                  value={formData.netVajan}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100"
                  placeholder="ઓટો કેલ્ક્યુલેટ"
                />
              </div>

              <div>
                <label htmlFor="totalAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  કુલ રકમ (₹)
                </label>
                <input
                  type="number"
                  id="totalAmount"
                  name="totalAmount"
                  min="0"
                  step="0.01"
                  value={formData.totalAmount}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 font-semibold text-lg"
                  placeholder="ઓટો કેલ્ક્યુલેટ"
                />
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">પેમેન્ટ માહિતી</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="paymentStatus" className="block text-sm font-medium text-gray-700 mb-2">
                  પેમેન્ટ સ્ટેટસ
                </label>
                <select
                  id="paymentStatus"
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="pending">બાકી</option>
                  <option value="partial">અર્ધું</option>
                  <option value="paid">ચુકતે</option>
                </select>
              </div>

              <div>
                <label htmlFor="paidAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  મળેલ રકમ (₹)
                </label>
                <input
                  type="number"
                  id="paidAmount"
                  name="paidAmount"
                  min="0"
                  step="0.01"
                  max={formData.totalAmount}
                  value={formData.paidAmount}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="મળેલ રકમ"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
            >
              રદ કરો
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
            >
              <Save className="h-5 w-5" />
              <span>{editingEntry ? 'અપડેટ કરો' : 'સેવ કરો'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}