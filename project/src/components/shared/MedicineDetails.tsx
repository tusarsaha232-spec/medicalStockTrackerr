import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, DollarSign, Package, AlertTriangle, Download, Pill } from 'lucide-react';
import Header from './Header';
import QRCodeGenerator from './QRCodeGenerator';
import { getMedicineById } from '../../utils/mockData';

const MedicineDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [medicine, setMedicine] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const medicineData = getMedicineById(parseInt(id));
      setMedicine(medicineData);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Medicine Not Found</h2>
          <p className="text-gray-600">The requested medicine could not be found.</p>
        </div>
      </div>
    );
  }

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { color: 'text-red-600', bg: 'bg-red-50', label: 'Out of Stock' };
    if (stock < 10) return { color: 'text-yellow-600', bg: 'bg-yellow-50', label: 'Low Stock' };
    return { color: 'text-green-600', bg: 'bg-green-50', label: 'In Stock' };
  };

  const stockStatus = getStockStatus(medicine.stock);

  const detailedInfo = {
    advantages: [
      'Effective for pain relief',
      'Fast acting formula',
      'Widely available and affordable',
      'Well-tolerated by most patients'
    ],
    disadvantages: [
      'May cause stomach irritation in some cases',
      'Not suitable for patients with liver problems',
      'Can interact with blood thinners',
      'May mask symptoms of serious conditions'
    ],
    dosage: 'Take 1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours.',
    sideEffects: [
      'Nausea or vomiting',
      'Stomach pain',
      'Dizziness',
      'Allergic reactions (rare)'
    ],
    warnings: [
      'Do not exceed recommended dose',
      'Consult doctor if pregnant or breastfeeding',
      'Avoid alcohol while taking this medication',
      'Do not use if allergic to active ingredients'
    ],
    storage: 'Store in a cool, dry place below 25°C. Keep away from direct sunlight and moisture.'
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Medicine Details" showBack={true} />
      
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Pill className="w-8 h-8" />
                  <h1 className="text-3xl font-bold">{medicine.name}</h1>
                </div>
                <p className="text-xl opacity-90">{medicine.type}</p>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${stockStatus.bg} ${stockStatus.color}`}>
                  {stockStatus.label}
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">${medicine.price}</p>
                <p className="opacity-90">per unit</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
            {/* Basic Information */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Package className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">Stock Information</h3>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{medicine.stock} units</p>
                  <p className="text-sm text-gray-600">Available in stock</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">Expiry Date</h3>
                  </div>
                  <p className="text-lg font-semibold text-gray-800">{medicine.expiryDate}</p>
                  <p className="text-sm text-gray-600">Best before</p>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-green-800 mb-3">Advantages</h3>
                  <ul className="list-disc list-inside space-y-1 text-green-700">
                    {detailedInfo.advantages.map((advantage, index) => (
                      <li key={index}>{advantage}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="font-semibold text-yellow-800 mb-3">Disadvantages & Side Effects</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-yellow-700 mb-2">Disadvantages:</h4>
                      <ul className="list-disc list-inside space-y-1 text-yellow-700 text-sm">
                        {detailedInfo.disadvantages.map((disadvantage, index) => (
                          <li key={index}>{disadvantage}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-yellow-700 mb-2">Side Effects:</h4>
                      <ul className="list-disc list-inside space-y-1 text-yellow-700 text-sm">
                        {detailedInfo.sideEffects.map((effect, index) => (
                          <li key={index}>{effect}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-800 mb-3">Dosage & Usage</h3>
                  <p className="text-blue-700">{detailedInfo.dosage}</p>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="font-semibold text-red-800">Important Warnings</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-red-700">
                    {detailedInfo.warnings.map((warning, index) => (
                      <li key={index}>{warning}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Storage Instructions</h3>
                  <p className="text-gray-700">{detailedInfo.storage}</p>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-4">Medicine QR Code</h3>
                <QRCodeGenerator 
                  data={`${window.location.origin}/medicine/${medicine.id}`}
                  medicine={medicine}
                />
                <p className="text-sm text-gray-600 mt-4">
                  Scan for full details, dosage, and safety guide
                </p>
              </div>

              {/* Additional Info */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Medicine Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Medicine ID</p>
                    <p className="font-medium">MED-{medicine.id.toString().padStart(4, '0')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Category</p>
                    <p className="font-medium">{medicine.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="font-medium">{medicine.description || 'No description available'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineDetails;