import React, { useState } from 'react';
import { Download, FileText, Printer, Search, Eye } from 'lucide-react';
import { Entry } from '../types';

interface BillGenerationProps {
  entries: Entry[];
}

export default function BillGeneration({ entries }: BillGenerationProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);

  const filteredEntries = entries.filter(entry =>
    entry.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.vahanNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generatePDF = (entry: Entry) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const billHTML = `
      <!DOCTYPE html>
      <html lang="gu">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>બિલ - ${entry.billNumber}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;700&display=swap');
          body {
            font-family: 'Noto Sans Gujarati', Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
            font-size: 14px;
            line-height: 1.4;
          }
          .bill-container {
            max-width: 800px;
            margin: 0 auto;
            border: 3px solid #000;
            padding: 20px;
            background: white;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #000;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }
          .company-name {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 5px;
            color: #000;
          }
          .company-details {
            font-size: 16px;
            margin-bottom: 10px;
            color: #333;
          }
          .bill-title {
            font-size: 24px;
            font-weight: bold;
            margin-top: 10px;
            color: #000;
            text-decoration: underline;
          }
          .bill-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
            font-size: 16px;
          }
          .bill-info-left, .bill-info-right {
            padding: 10px;
            border: 1px solid #000;
          }
          .details-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 14px;
          }
          .details-table th,
          .details-table td {
            border: 2px solid #000;
            padding: 10px;
            text-align: left;
            vertical-align: middle;
          }
          .details-table th {
            background-color: #e5e5e5;
            font-weight: bold;
            text-align: center;
          }
          .details-table td {
            text-align: center;
          }
          .total-section {
            text-align: right;
            margin-top: 20px;
            font-size: 20px;
            font-weight: bold;
            border: 2px solid #000;
            padding: 15px;
            background-color: #f9f9f9;
          }
          .footer {
            margin-top: 40px;
            text-align: center;
            border-top: 2px solid #000;
            padding-top: 15px;
            font-size: 16px;
          }
          .signature-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 50px;
            margin-top: 40px;
            text-align: center;
          }
          .signature-box {
            border-top: 2px solid #000;
            padding-top: 10px;
            margin-top: 50px;
          }
          @media print {
            body { 
              margin: 0; 
              padding: 5px; 
              font-size: 12px;
            }
            .bill-container { 
              border: 3px solid #000; 
              max-width: none;
              margin: 0;
            }
            .company-name { font-size: 24px; }
            .bill-title { font-size: 20px; }
            .total-section { font-size: 18px; }
          }
        </style>
      </head>
      <body>
        <div class="bill-container">
          <div class="header">
            <div class="company-name">રાજ ખોડિયાર સ્ટોન ક્રશર</div>
            <div class="company-details">
              મેથાલી ની ધારે<br>
              મોબાઈલ: 9737468847<br>
              Lease Holder: QL2003007508-SHREE DEEPBHAI VINUBHAI RATHOD
            </div>
            <div class="bill-title">બિલ</div>
          </div>

          <div class="bill-info">
            <div class="bill-info-left">
              <strong>બિલ નંબર:</strong> ${entry.billNumber}<br>
              <strong>તારીખ:</strong> ${new Date(entry.date).toLocaleDateString('gu-IN')}<br>
              <strong>વાહન નંબર:</strong> ${entry.vahanNumber}
            </div>
            <div class="bill-info-right">
              <strong>પાર્ટી:</strong> ${entry.partyName}<br>
              <strong>મોબાઈલ:</strong> ${entry.partyMobile}<br>
              ${entry.address ? `<strong>સરનામું:</strong> ${entry.address}<br>` : ''}
            </div>
          </div>

          <table class="details-table">
            <thead>
              <tr>
                <th colspan="4" style="font-size: 16px; background-color: #d0d0d0;">માલની વિગત</th>
              </tr>
            </thead>
            <tbody>
            <tr>
              <th>માલ (mm)</th>
              <td>${entry.maal}</td>
              <th>ભાવ પર ટન (₹)</th>
              <td>${entry.bhavParTone}</td>
            </tr>
            <tr>
              <th>ભરેલ વજન (ટન)</th>
              <td>${entry.bharelVajan}</td>
              <th>ખાલી વજન (ટન)</th>
              <td>${entry.khaliVajan}</td>
            </tr>
            <tr>
              <th>નેટ વજન (ટન)</th>
              <td style="font-weight: bold; font-size: 16px; background-color: #f0f0f0;">${entry.netVajan}</td>
              <th>માલની રકમ (₹)</th>
              <td style="font-weight: bold;">${(entry.netVajan * entry.bhavParTone).toLocaleString('en-IN')}</td>
            </tr>
            ${entry.mapa ? `
            <tr>
              <th>માપ (બ્રાસ)</th>
              <td>${entry.mapa}</td>
              <th>રોયલ્ટી પર ટન (₹)</th>
              <td>${entry.royaltiTone}</td>
            </tr>
            <tr>
              <th colspan="3">રોયલ્ટી રકમ (₹)</th>
              <td style="font-weight: bold;">${(entry.netVajan * entry.royaltiTone).toLocaleString('en-IN')}</td>
            </tr>
            ` : ''}
            ${entry.royaltiNumber ? `
            <tr>
              <th>રોયલ્ટી નંબર</th>
              <td colspan="3">${entry.royaltiNumber}</td>
            </tr>
            ` : ''}
            </tbody>
          </table>

          <div class="total-section">
            <div style="font-size: 24px; margin-bottom: 10px;">કુલ રકમ: ₹${entry.totalAmount.toLocaleString('en-IN')}</div>
            ${entry.paidAmount > 0 ? `<div>મળેલ રકમ: ₹${entry.paidAmount.toLocaleString('en-IN')}</div>` : ''}
            ${entry.totalAmount - entry.paidAmount > 0 ? `<div>બાકી રકમ: ₹${(entry.totalAmount - entry.paidAmount).toLocaleString('en-IN')}</div>` : ''}
          </div>

          <div class="signature-section">
            <div>
              <div class="signature-box">પાર્ટીની સહી</div>
            </div>
            <div>
              <div class="signature-box">કંપનીની સહી</div>
            </div>
          </div>

          <div class="footer">
            <p style="margin: 5px 0;"><strong>આભાર!</strong></p>
            <p style="margin: 5px 0;"><strong>રાજ ખોડિયાર સ્ટોન ક્રશર</strong></p>
            <p style="margin: 5px 0; font-size: 12px;">મેથાલી ની ધારે | મોબાઈલ: 9737468847</p>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(billHTML);
    printWindow.document.close();
  };

  const downloadPDF = (entry: Entry) => {
    // For a proper PDF download, you would typically use a library like jsPDF
    // For now, we'll use the browser's print-to-PDF functionality
    generatePDF(entry);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">બિલ બનાવો અને ડાઉનલોડ કરો</h2>
          <div className="flex items-center space-x-2 text-orange-600">
            <FileText className="h-6 w-6" />
            <span className="text-sm">કુલ બિલ: {entries.length}</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="બિલ નંબર, પાર્ટી કે વાહન નંબર શોધો..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        {/* Bills List */}
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">કોઈ બિલ મળ્યું નથી</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedEntry(entry)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      <span>પ્રીવ્યૂ</span>
                    </button>
                    <button
                      onClick={() => generatePDF(entry)}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <Printer className="h-4 w-4" />
                      <span>પ્રિન્ટ</span>
                    </button>
                    <button
                      onClick={() => downloadPDF(entry)}
                      className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>ડાઉનલોડ</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bill Preview Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">બિલ પ્રીવ્યૂ</h3>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>
            
            {/* Bill Preview */}
            <div className="border-2 border-gray-300 p-6 bg-white" style={{ fontFamily: 'Noto Sans Gujarati, Arial, sans-serif' }}>
              <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
                <h1 className="text-2xl font-bold mb-2">રાજ ખોડિયાર સ્ટોન ક્રશર</h1>
                <p className="text-gray-600">મેથાલી ની ધારે | મોબાઈલ: 9737468847</p>
                <p className="text-xs text-gray-500">Lease Holder: QL2003007508-SHREE DEEPBHAI VINUBHAI RATHOD</p>
                <h2 className="text-xl font-bold mt-4">બિલ</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p><strong>બિલ નંબર:</strong> {selectedEntry.billNumber}</p>
                  <p><strong>તારીખ:</strong> {new Date(selectedEntry.date).toLocaleDateString('gu-IN')}</p>
                  <p><strong>વાહન નંબર:</strong> {selectedEntry.vahanNumber}</p>
                </div>
                <div>
                  <p><strong>પાર્ટી:</strong> {selectedEntry.partyName}</p>
                  <p><strong>મોબાઈલ:</strong> {selectedEntry.partyMobile}</p>
                  {selectedEntry.address && <p><strong>સરનામું:</strong> {selectedEntry.address}</p>}
                </div>
              </div>

              <table className="w-full border-collapse border border-gray-300 mb-6">
                <thead>
                  <tr>
                    <th className="border border-gray-300 p-3 bg-gray-200 text-center" colSpan={4}>માલની વિગત</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="border border-gray-300 p-2 bg-gray-100">માલ (mm)</th>
                    <td className="border border-gray-300 p-2">{selectedEntry.maal}</td>
                    <th className="border border-gray-300 p-2 bg-gray-100">ભાવ પર ટન (₹)</th>
                    <td className="border border-gray-300 p-2">{selectedEntry.bhavParTone}</td>
                  </tr>
                  <tr>
                    <th className="border border-gray-300 p-2 bg-gray-100">ભરેલ વજન (ટન)</th>
                    <td className="border border-gray-300 p-2">{selectedEntry.bharelVajan}</td>
                    <th className="border border-gray-300 p-2 bg-gray-100">ખાલી વજન (ટન)</th>
                    <td className="border border-gray-300 p-2">{selectedEntry.khaliVajan}</td>
                  </tr>
                  <tr>
                    <th className="border border-gray-300 p-2 bg-gray-100">નેટ વજન (ટન)</th>
                    <td className="border border-gray-300 p-2 font-bold text-lg bg-gray-50">{selectedEntry.netVajan}</td>
                    <th className="border border-gray-300 p-2 bg-gray-100">માલની રકમ (₹)</th>
                    <td className="border border-gray-300 p-2 font-bold">{(selectedEntry.netVajan * selectedEntry.bhavParTone).toLocaleString('en-IN')}</td>
                  </tr>
                  {selectedEntry.mapa > 0 && (
                    <>
                    <tr>
                      <th className="border border-gray-300 p-2 bg-gray-100">માપ (બ્રાસ)</th>
                      <td className="border border-gray-300 p-2">{selectedEntry.mapa}</td>
                      <th className="border border-gray-300 p-2 bg-gray-100">રોયલ્ટી પર ટન (₹)</th>
                      <td className="border border-gray-300 p-2">{selectedEntry.royaltiTone}</td>
                    </tr>
                    <tr>
                      <th className="border border-gray-300 p-2 bg-gray-100" colSpan={3}>રોયલ્ટી રકમ (₹)</th>
                      <td className="border border-gray-300 p-2 font-bold">{(selectedEntry.netVajan * selectedEntry.royaltiTone).toLocaleString('en-IN')}</td>
                    </tr>
                    </>
                  )}
                  {selectedEntry.royaltiNumber && (
                    <tr>
                      <th className="border border-gray-300 p-2 bg-gray-100">રોયલ્ટી નંબર</th>
                      <td className="border border-gray-300 p-2" colSpan={3}>{selectedEntry.royaltiNumber}</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="text-right space-y-2 text-lg border-2 border-gray-300 p-4 bg-gray-50">
                <div className="font-bold text-2xl">કુલ રકમ: ₹{selectedEntry.totalAmount.toLocaleString('en-IN')}</div>
                {selectedEntry.paidAmount > 0 && (
                  <div>મળેલ રકમ: ₹{selectedEntry.paidAmount.toLocaleString('en-IN')}</div>
                )}
                {selectedEntry.totalAmount - selectedEntry.paidAmount > 0 && (
                  <div className="text-red-600 font-bold">
                    બાકી રકમ: ₹{(selectedEntry.totalAmount - selectedEntry.paidAmount).toLocaleString('en-IN')}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-8 mt-8">
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 mt-12 pt-2">પાર્ટીની સહી</div>
                </div>
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 mt-12 pt-2">કંપનીની સહી</div>
                </div>
              </div>

              <div className="text-center mt-8 pt-4 border-t-2 border-gray-300">
                <p>આભાર!</p>
                <p className="font-bold">રાજ ખોડિયાર સ્ટોન ક્રશર</p>
                <p className="text-sm text-gray-600">મેથાલી ની ધારે | મોબાઈલ: 9737468847</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => generatePDF(selectedEntry)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Printer className="h-4 w-4" />
                <span>પ્રિન્ટ</span>
              </button>
              <button
                onClick={() => downloadPDF(selectedEntry)}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>ડાઉનલોડ PDF</span>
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