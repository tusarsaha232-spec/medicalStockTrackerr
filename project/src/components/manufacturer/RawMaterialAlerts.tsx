import React, { useState, useEffect } from 'react';
import { AlertTriangle, Package, TrendingDown, RefreshCw } from 'lucide-react';
import Header from '../shared/Header';

interface RawMaterial {
  id: number;
  name: string;
  currentStock: number;
  threshold: number;
  unit: string;
  supplier: string;
  lastRestocked: string;
  status: 'Critical' | 'Low' | 'Good';
}

const RawMaterialAlerts: React.FC = () => {
  const [materials, setMaterials] = useState<RawMaterial[]>([]);

  useEffect(() => {
    // Mock raw materials data
    const mockMaterials: RawMaterial[] = [
      {
        id: 1,
        name: 'Paracetamol Base',
        currentStock: 5,
        threshold: 50,
        unit: 'kg',
        supplier: 'ChemSupply Co.',
        lastRestocked: '2024-12-15',
        status: 'Critical'
      },
      {
        id: 2,
        name: 'Ibuprofen Powder',
        currentStock: 25,
        threshold: 30,
        unit: 'kg',
        supplier: 'PharmaRaw Ltd',
        lastRestocked: '2024-12-20',
        status: 'Low'
      },
      {
        id: 3,
        name: 'Plastic Vials (500ml)',
        currentStock: 3,
        threshold: 100,
        unit: 'boxes',
        supplier: 'PackagePro',
        lastRestocked: '2024-12-10',
        status: 'Critical'
      },
      {
        id: 4,
        name: 'Gelatin Capsules',
        currentStock: 8,
        threshold: 20,
        unit: 'thousand',
        supplier: 'CapsuleMakers',
        lastRestocked: '2024-12-25',
        status: 'Low'
      },
      {
        id: 5,
        name: 'Glucose Syrup',
        currentStock: 45,
        threshold: 25,
        unit: 'liters',
        supplier: 'SweetSupply Inc',
        lastRestocked: '2024-12-28',
        status: 'Good'
      },
      {
        id: 6,
        name: 'Aspirin Powder',
        currentStock: 2,
        threshold: 40,
        unit: 'kg',
        supplier: 'ChemSupply Co.',
        lastRestocked: '2024-12-05',
        status: 'Critical'
      },
      {
        id: 7,
        name: 'Blister Packs',
        currentStock: 15,
        threshold: 50,
        unit: 'sheets',
        supplier: 'PackagePro',
        lastRestocked: '2024-12-22',
        status: 'Low'
      },
      {
        id: 8,
        name: 'Distilled Water',
        currentStock: 120,
        threshold: 50,
        unit: 'liters',
        supplier: 'PureWater Co.',
        lastRestocked: '2024-12-29',
        status: 'Good'
      }
    ];
    
    setMaterials(mockMaterials);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'Low': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Good': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAlertIcon = (status: string) => {
    switch (status) {
      case 'Critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'Low': return <TrendingDown className="w-5 h-5 text-yellow-500" />;
      case 'Good': return <Package className="w-5 h-5 text-green-500" />;
      default: return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const criticalMaterials = materials.filter(m => m.status === 'Critical');
  const lowMaterials = materials.filter(m => m.status === 'Low');
  const goodMaterials = materials.filter(m => m.status === 'Good');

  const handleRestock = (materialId: number) => {
    alert(`Restock order initiated for material ID: ${materialId}`);
    // In a real app, this would trigger a restock process
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Raw Material Alerts" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <div>
                <h3 className="text-lg font-semibold text-red-800">Critical Stock</h3>
                <p className="text-2xl font-bold text-red-600">{criticalMaterials.length}</p>
                <p className="text-sm text-red-600">Immediate attention required</p>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
            <div className="flex items-center gap-3">
              <TrendingDown className="w-8 h-8 text-yellow-500" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800">Low Stock</h3>
                <p className="text-2xl font-bold text-yellow-600">{lowMaterials.length}</p>
                <p className="text-sm text-yellow-600">Order soon</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-lg">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8 text-green-500" />
              <div>
                <h3 className="text-lg font-semibold text-green-800">Good Stock</h3>
                <p className="text-2xl font-bold text-green-600">{goodMaterials.length}</p>
                <p className="text-sm text-green-600">Well stocked</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-700 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Raw Material Inventory</h2>
              <p className="text-gray-600">Monitor material stock levels</p>
            </div>
          </div>

          {/* Materials Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Material
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Current Stock
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Threshold
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Last Restocked
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {materials.map((material) => (
                  <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {getAlertIcon(material.status)}
                        <div>
                          <div className="text-sm font-medium text-gray-800">{material.name}</div>
                          <div className="text-sm text-gray-500">ID: RM-{material.id.toString().padStart(3, '0')}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">
                        {material.currentStock} {material.unit}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className={`h-2 rounded-full ${
                            material.status === 'Critical' ? 'bg-red-500' :
                            material.status === 'Low' ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ 
                            width: `${Math.min((material.currentStock / material.threshold) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">
                        {material.threshold} {material.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-800">{material.supplier}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{material.lastRestocked}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(material.status)}`}>
                        {material.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {(material.status === 'Critical' || material.status === 'Low') && (
                        <button
                          onClick={() => handleRestock(material.id)}
                          className="flex items-center gap-2 px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors text-sm"
                        >
                          <RefreshCw className="w-4 h-4" />
                          Restock
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SMS Alert Simulation */}
          {criticalMaterials.length > 0 && (
            <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-500" />
                <h3 className="text-lg font-semibold text-red-800">SMS Alert Simulation</h3>
              </div>
              <div className="bg-white border border-red-200 rounded p-4">
                <p className="text-sm font-mono text-gray-800">
                  📱 SMS Alert: {criticalMaterials.length} critical materials need immediate restocking. 
                  Materials: {criticalMaterials.map(m => m.name).join(', ')}. 
                  Please take immediate action.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  * This is a simulated SMS alert. In production, this would be sent via Twilio or similar service.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RawMaterialAlerts;