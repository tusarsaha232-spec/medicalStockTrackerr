import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Search, Filter, Calendar, DollarSign, Eye } from 'lucide-react';
import Header from '../shared/Header';

interface Medicine {
  id: number;
  name: string;
  type: string;
  batchNumber: string;
  productionDate: string;
  expiryDate: string;
  unitPrice: string;
  stock: number;
  composition?: string;
  description?: string;
}

const ViewProduction: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Load medicines from localStorage
    const manufacturerMedicines = JSON.parse(localStorage.getItem('manufacturerMedicines') || '[]');
    setMedicines(manufacturerMedicines);
    setFilteredMedicines(manufacturerMedicines);
  }, []);

  useEffect(() => {
    let filtered = medicines;

    if (searchTerm) {
      filtered = filtered.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter) {
      filtered = filtered.filter(medicine => medicine.type === typeFilter);
    }

    setFilteredMedicines(filtered);
  }, [searchTerm, typeFilter, medicines]);

  const uniqueTypes = [...new Set(medicines.map(med => med.type))];

  const handleMedicineClick = (medicine: Medicine) => {
    // Create a temporary medicine in the shared format and navigate
    const medicineForDetails = {
      ...medicine,
      price: parseFloat(medicine.unitPrice),
      manufacturer: 'Your Company'
    };
    
    // Store temporarily for details page
    localStorage.setItem('tempMedicine', JSON.stringify(medicineForDetails));
    navigate(`/manufacturer/medicine/${medicine.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Production Overview" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Production Overview</h2>
              <p className="text-gray-600">View all manufactured medicines</p>
            </div>
          </div>

          {/* Search and Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search medicines by name or batch number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Medicines Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Medicine Details
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Batch Info
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMedicines.length > 0 ? (
                  filteredMedicines.map((medicine) => (
                    <tr key={medicine.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <button
                            onClick={() => handleMedicineClick(medicine)}
                            className="text-lg font-medium text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            {medicine.name}
                          </button>
                          <p className="text-sm text-gray-500">{medicine.type}</p>
                          {medicine.composition && (
                            <p className="text-sm text-gray-400">{medicine.composition}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-800">{medicine.batchNumber}</div>
                        <div className="text-sm text-gray-500">Batch #{medicine.batchNumber}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <div>
                            <div>Prod: {medicine.productionDate}</div>
                            <div>Exp: {medicine.expiryDate}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="text-lg font-semibold text-green-600">
                            ${medicine.unitPrice}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleMedicineClick(medicine)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="text-gray-500">
                        <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">No medicines found</p>
                        <p className="text-sm">
                          {searchTerm || typeFilter 
                            ? 'Try adjusting your search or filters' 
                            : 'Start by adding your first medicine'
                          }
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800">Total Medicines</h4>
              <p className="text-2xl font-bold text-blue-600">{medicines.length}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-800">Total Value</h4>
              <p className="text-2xl font-bold text-green-600">
                ${medicines.reduce((sum, med) => sum + parseFloat(med.unitPrice || '0'), 0).toFixed(2)}
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-medium text-purple-800">Medicine Types</h4>
              <p className="text-2xl font-bold text-purple-600">{uniqueTypes.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProduction;