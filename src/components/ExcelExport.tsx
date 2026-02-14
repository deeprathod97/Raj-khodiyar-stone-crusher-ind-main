import React from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Entry, Customer, LoadingPass, MaterialRate, FuelEntry, Worker, WorkerAttendance, WorkerAdvance } from '../types';

interface ExcelExportProps {
  entries: Entry[];
  customers: Customer[];
  loadingPasses: LoadingPass[];
  materialRates: MaterialRate[];
  fuelEntries: FuelEntry[];
  workers: Worker[];
  workerAttendance: WorkerAttendance[];
  workerAdvances: WorkerAdvance[];
}

export default function ExcelExport({ 
  entries, 
  customers, 
  loadingPasses, 
  materialRates, 
  fuelEntries, 
  workers, 
  workerAttendance, 
  workerAdvances 
}: ExcelExportProps) {
  const exportEntriesToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      entries.map(entry => ({
        'બિલ નંબર': entry.billNumber,
        'તારીખ': new Date(entry.date).toLocaleDateString('gu-IN'),
        'પાર્ટીનું નામ': entry.partyName,
        'મોબાઈલ નંબર': entry.partyMobile,
        'સરનામું': entry.address,
        'વાહન નંબર': entry.vahanNumber,
        'માલ (mm)': entry.maal,
        'ભાવ પર ટન': entry.bhavParTone,
        'માપ (બ્રાસ)': entry.mapa,
        'રોયલ્ટી નંબર': entry.royaltiNumber,
        'રોયલ્ટી પર ટન': entry.royaltiTone,
        'ભરેલ વજન': entry.bharelVajan,
        'ખાલી વજન': entry.khaliVajan,
        'નેટ વજન': entry.netVajan,
        'કુલ રકમ': entry.totalAmount,
        'મળેલ રકમ': entry.paidAmount,
        'બાકી રકમ': entry.totalAmount - entry.paidAmount,
        'પેમેન્ટ સ્ટેટસ': entry.paymentStatus === 'paid' ? 'ચુકતે' : 
                          entry.paymentStatus === 'partial' ? 'અર્ધું' : 'બાકી'
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'કાપશી ડેટા');

    const fileName = `કાપશી_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportCustomersToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      customers.map(customer => ({
        'નામ': customer.name,
        'મોબાઈલ નંબર': customer.mobile,
        'સરનામું': customer.address,
        'GST નંબર': customer.gstNumber || '',
        'બનાવવાની તારીખ': new Date(customer.createdAt).toLocaleDateString('gu-IN')
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'કસ્ટમર ડેટા');

    const fileName = `કસ્ટમર_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportLoadingPassesToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      loadingPasses.map(pass => ({
        'પાસ નંબર': pass.passNumber,
        'તારીખ': new Date(pass.date).toLocaleDateString('gu-IN'),
        'પાર્ટીનું નામ': pass.partyName,
        'મોબાઈલ નંબર': pass.partyMobile,
        'સરનામું': pass.address,
        'વાહન નંબર': pass.vahanNumber,
        'માલ (mm)': pass.maal,
        'લક્ષ્ય ટનેજ': pass.targetTonnage,
        'વાસ્તવિક ટનેજ': pass.actualTonnage,
        'દર પર ટન': pass.rate,
        'કુલ રકમ': pass.totalAmount,
        'સ્ટેટસ': pass.status === 'completed' ? 'પૂર્ણ' : pass.status === 'cancelled' ? 'રદ' : 'બાકી',
        'નોંધ': pass.notes || ''
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'લોડિંગ પાસ ડેટા');

    const fileName = `લોડિંગ_પાસ_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportMaterialRatesToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      materialRates.map(rate => ({
        'માલનો સાઈઝ (mm)': rate.materialSize,
        'ભાવ પર ટન (₹)': rate.ratePerTon,
        'રોયલ્ટી પર ટન (₹)': rate.royaltyPerTon,
        'કુલ પર ટન (₹)': rate.ratePerTon + rate.royaltyPerTon,
        'બનાવવાની તારીખ': new Date(rate.createdAt).toLocaleDateString('gu-IN'),
        'અપડેટ તારીખ': new Date(rate.updatedAt).toLocaleDateString('gu-IN')
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'માલ રેટ ડેટા');

    const fileName = `માલ_રેટ_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportFuelEntriesToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      fuelEntries.map(entry => ({
        'સ્લિપ નંબર': entry.slipNumber,
        'તારીખ': new Date(entry.date).toLocaleDateString('gu-IN'),
        'પેટ્રોલ પંપ': entry.petrolPumpName,
        'ફ્યુઅલ પ્રકાર': entry.fuelType === 'petrol' ? 'પેટ્રોલ' : 'ડીઝલ',
        'કુલ લીટર': entry.totalLiters,
        'પર લીટર ભાવ (₹)': entry.pricePerLiter,
        'કુલ રકમ (₹)': entry.totalAmount,
        'નોંધ': entry.notes || ''
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'ફ્યુઅલ ડેટા');

    const fileName = `ફ્યુઅલ_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportWorkersToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      workers.map(worker => ({
        'મજૂરનું નામ': worker.name,
        'મોબાઈલ નંબર': worker.mobile,
        'કામનો પ્રકાર': worker.workType,
        'માસિક પગાર (₹)': worker.monthlySalary,
        'કુલ ઉધાર (₹)': workerAdvances
          .filter(advance => advance.workerId === worker.id)
          .reduce((sum, advance) => sum + advance.amount, 0),
        'બનાવવાની તારીખ': new Date(worker.createdAt).toLocaleDateString('gu-IN')
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'મજૂર ડેટા');

    const fileName = `મજૂર_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const exportAllDataToExcel = () => {
    const workbook = XLSX.utils.book_new();

    // Entries sheet
    const entriesWorksheet = XLSX.utils.json_to_sheet(
      entries.map(entry => ({
        'બિલ નંબર': entry.billNumber,
        'તારીખ': new Date(entry.date).toLocaleDateString('gu-IN'),
        'પાર્ટીનું નામ': entry.partyName,
        'મોબાઈલ નંબર': entry.partyMobile,
        'સરનામું': entry.address,
        'વાહન નંબર': entry.vahanNumber,
        'માલ (mm)': entry.maal,
        'ભાવ પર ટન': entry.bhavParTone,
        'માપ (બ્રાસ)': entry.mapa,
        'રોયલ્ટી નંબર': entry.royaltiNumber,
        'રોયલ્ટી પર ટન': entry.royaltiTone,
        'ભરેલ વજન': entry.bharelVajan,
        'ખાલી વજન': entry.khaliVajan,
        'નેટ વજન': entry.netVajan,
        'કુલ રકમ': entry.totalAmount,
        'મળેલ રકમ': entry.paidAmount,
        'બાકી રકમ': entry.totalAmount - entry.paidAmount,
        'પેમેન્ટ સ્ટેટસ': entry.paymentStatus === 'paid' ? 'ચુકતે' : 
                          entry.paymentStatus === 'partial' ? 'અર્ધું' : 'બાકી'
      }))
    );

    // Customers sheet
    const customersWorksheet = XLSX.utils.json_to_sheet(
      customers.map(customer => ({
        'નામ': customer.name,
        'મોબાઈલ નંબર': customer.mobile,
        'સરનામું': customer.address,
        'GST નંબર': customer.gstNumber || '',
        'બનાવવાની તારીખ': new Date(customer.createdAt).toLocaleDateString('gu-IN')
      }))
    );

    // Loading Passes sheet
    const loadingPassesWorksheet = XLSX.utils.json_to_sheet(
      loadingPasses.map(pass => ({
        'પાસ નંબર': pass.passNumber,
        'તારીખ': new Date(pass.date).toLocaleDateString('gu-IN'),
        'પાર્ટીનું નામ': pass.partyName,
        'મોબાઈલ નંબર': pass.partyMobile,
        'સરનામું': pass.address,
        'વાહન નંબર': pass.vahanNumber,
        'માલ (mm)': pass.maal,
        'લક્ષ્ય ટનેજ': pass.targetTonnage,
        'વાસ્તવિક ટનેજ': pass.actualTonnage,
        'દર પર ટન': pass.rate,
        'કુલ રકમ': pass.totalAmount,
        'સ્ટેટસ': pass.status === 'completed' ? 'પૂર્ણ' : pass.status === 'cancelled' ? 'રદ' : 'બાકી',
        'નોંધ': pass.notes || ''
      }))
    );

    // Material Rates sheet
    const materialRatesWorksheet = XLSX.utils.json_to_sheet(
      materialRates.map(rate => ({
        'માલનો સાઈઝ (mm)': rate.materialSize,
        'ભાવ પર ટન (₹)': rate.ratePerTon,
        'રોયલ્ટી પર ટન (₹)': rate.royaltyPerTon,
        'કુલ પર ટન (₹)': rate.ratePerTon + rate.royaltyPerTon
      }))
    );

    // Fuel Entries sheet
    const fuelEntriesWorksheet = XLSX.utils.json_to_sheet(
      fuelEntries.map(entry => ({
        'સ્લિપ નંબર': entry.slipNumber,
        'તારીખ': new Date(entry.date).toLocaleDateString('gu-IN'),
        'પેટ્રોલ પંપ': entry.petrolPumpName,
        'ફ્યુઅલ પ્રકાર': entry.fuelType === 'petrol' ? 'પેટ્રોલ' : 'ડીઝલ',
        'કુલ લીટર': entry.totalLiters,
        'કુલ રકમ (₹)': entry.totalAmount
      }))
    );

    // Workers sheet
    const workersWorksheet = XLSX.utils.json_to_sheet(
      workers.map(worker => ({
        'મજૂરનું નામ': worker.name,
        'મોબાઈલ નંબર': worker.mobile,
        'કામનો પ્રકાર': worker.workType,
        'માસિક પગાર (₹)': worker.monthlySalary,
        'કુલ ઉધાર (₹)': workerAdvances
          .filter(advance => advance.workerId === worker.id)
          .reduce((sum, advance) => sum + advance.amount, 0)
      }))
    );

    // Summary sheet
    const totalAmount = entries.reduce((sum, entry) => sum + entry.totalAmount, 0);
    const totalPaid = entries.reduce((sum, entry) => sum + entry.paidAmount, 0);
    const totalPending = totalAmount - totalPaid;
    const totalLoadingPassAmount = loadingPasses.reduce((sum, pass) => sum + pass.totalAmount, 0);
    const totalFuelAmount = fuelEntries.reduce((sum, entry) => sum + entry.totalAmount, 0);
    const totalWorkerAdvances = workerAdvances.reduce((sum, advance) => sum + advance.amount, 0);

    const summaryData = [
      { 'વિગત': 'કુલ એન્ટ્રીઓ', 'મૂલ્ય': entries.length },
      { 'વિગત': 'કુલ કસ્ટમર', 'મૂલ્ય': customers.length },
      { 'વિગત': 'કુલ લોડિંગ પાસ', 'મૂલ્ય': loadingPasses.length },
      { 'વિગત': 'કુલ મજૂર', 'મૂલ્ય': workers.length },
      { 'વિગત': 'કુલ રકમ', 'મૂલ્ય': totalAmount },
      { 'વિગત': 'મળેલ રકમ', 'મૂલ્ય': totalPaid },
      { 'વિગત': 'બાકી રકમ', 'મૂલ્ય': totalPending },
      { 'વિગત': 'કુલ વજન (ટન)', 'મૂલ્ય': entries.reduce((sum, entry) => sum + entry.netVajan, 0) },
      { 'વિગત': 'લોડિંગ પાસ રકમ', 'મૂલ્ય': totalLoadingPassAmount },
      { 'વિગત': 'ફ્યુઅલ રકમ', 'મૂલ્ય': totalFuelAmount },
      { 'વિગત': 'મજૂર ઉધાર રકમ', 'મૂલ્ય': totalWorkerAdvances }
    ];

    const summaryWorksheet = XLSX.utils.json_to_sheet(summaryData);

    XLSX.utils.book_append_sheet(workbook, summaryWorksheet, 'સમરી');
    XLSX.utils.book_append_sheet(workbook, entriesWorksheet, 'કાપશી ડેટા');
    XLSX.utils.book_append_sheet(workbook, customersWorksheet, 'કસ્ટમર ડેટા');
    XLSX.utils.book_append_sheet(workbook, loadingPassesWorksheet, 'લોડિંગ પાસ ડેટા');
    XLSX.utils.book_append_sheet(workbook, materialRatesWorksheet, 'માલ રેટ ડેટા');
    XLSX.utils.book_append_sheet(workbook, fuelEntriesWorksheet, 'ફ્યુઅલ ડેટા');
    XLSX.utils.book_append_sheet(workbook, workersWorksheet, 'મજૂર ડેટા');

    const fileName = `સંપૂર્ણ_ડેટા_${new Date().toLocaleDateString('gu-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-green-500 p-2 rounded-lg">
            <FileSpreadsheet className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Excel Export</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">કાપશી ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધી કાપશી એન્ટ્રીઓ Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportEntriesToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-blue-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">કસ્ટમર ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધા કસ્ટમર Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportCustomersToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-purple-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">લોડિંગ પાસ ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધા લોડિંગ પાસ Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportLoadingPassesToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-purple-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">માલ રેટ ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધા માલના રેટ Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportMaterialRatesToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-blue-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">ફ્યુઅલ ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધી ફ્યુઅલ એન્ટ્રીઓ Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportFuelEntriesToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">મજૂર ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધા મજૂરોની માહિતી Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportWorkersToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <FileSpreadsheet className="h-12 w-12 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">સંપૂર્ણ ડેટા</h3>
            <p className="text-sm text-gray-600 mb-4">બધો ડેટા સાથે સમરી Excel માં ડાઉનલોડ કરો</p>
            <button
              onClick={exportAllDataToExcel}
              className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors mx-auto"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Excel Export ની વિશેષતાઓ:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• બધા ડેટા ગુજરાતી ભાષામાં</li>
            <li>• કુલ રકમ, મળેલ રકમ, બાકી રકમની ગણતરી</li>
            <li>• તારીખ અને સમયની યોગ્ય ફોર્મેટિંગ</li>
            <li>• અલગ શીટ્સમાં કાપશી, કસ્ટમર, લોડિંગ પાસ, ફ્યુઅલ અને મજૂર ડેટા</li>
            <li>• સમરી શીટ સાથે કુલ આંકડા</li>
          </ul>
        </div>
      </div>
    </div>
  );
}