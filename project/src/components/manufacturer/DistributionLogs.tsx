import React, { useState, useEffect } from 'react';
import { FileText, Search, Calendar, Truck, Package } from 'lucide-react';
import Header from '../shared/Header';

interface Distribution {
  id: number;
  medicine: string;
  batchNo: string;
  quantity: number;
  purchaserId: string;
  date: string;
  trackingId: string;
  status: string;
}

const DistributionLogs: React.FC = () => {
  const [logs, setLogs] = useState<Distribution[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredLogs, setFilteredLogs] = useState<Distribution[]>([]);

  useEffect(() => {
    // Load distribution logs from localStorage and mock data
    const savedDistributions = JSON.parse(localStorage.getItem('distributions') || '[]');
    
    const mockLogs: Distribution[] = [
      {
        id: 1,
        medicine: 'Paracetamol',
        batchNo: 'BT-2024-001',
        quantity: 500,
        purchaserId: 'PUR-001',
        date: '2024-12-28',
        trackingId: 'TRK-1703764800000',
        status: 'Delivered'
      },
      {
        id: 2,
        medicine: 'Ibuprofen',
        batchNo: 'BT-2024-002',
        quantity: 250,
        purchaserId: 'PUR-002',
        date: '2024-12-29',
        trackingId: 'TRK-1703851200000',
        status: 'In Transit'
      },
      {
        id: 3,
        medicine: 'Aspirin',
        batchNo: 'BT-2024-003',
        quantity: 300,
        purchaserId: 'PUR-003',
        date: '2024-12-30',
        trackingId: 'TRK-1703937600000',
        status: 'Shipped'
      },
    ];

    const allLogs = [...mockLogs, ...savedDistributions];
    setLogs(allLogs);
    setFilteredLogs(allLogs);
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = logs.filter(log =>
        log.medicine.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.batchNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.purchaserId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.trackingId.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredLogs(filtered);
    } else {
      setFilteredLogs(logs);
    }
  }, [searchTerm, logs]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'in transit': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Distribution Logs" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Distribution History</h2>
              <p className="text-gray-600">Track all medicine distributions</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by medicine, batch, purchaser, or tracking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          {/* Distribution Logs Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Medicine & Batch
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Purchaser
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Tracking ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-800 flex items-center gap-2">
                            <Package className="w-4 h-4 text-blue-500" />
                            {log.medicine}
                          </div>
                          <div className="text-sm text-gray-500">Batch: {log.batchNo}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-800">{log.quantity} units</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-800">{log.purchaserId}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          {log.date}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm font-mono text-gray-600">
                          <Truck className="w-4 h-4" />
                          {log.trackingId}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(log.status)}`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <div className="text-gray-500">
                        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">No distribution logs found</p>
                        <p className="text-sm">
                          {searchTerm ? 'Try adjusting your search terms' : 'Start distributing medicines to see logs here'}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Statistics */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-teal-50 p-4 rounded-lg">
              <h4 className="font-medium text-teal-800">Total Distributions</h4>
              <p className="text-2xl font-bold text-teal-600">{logs.length}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-800">Delivered</h4>
              <p className="text-2xl font-bold text-green-600">
                {logs.filter(log => log.status.toLowerCase() === 'delivered').length}
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800">In Transit</h4>
              <p className="text-2xl font-bold text-blue-600">
                {logs.filter(log => log.status.toLowerCase().includes('transit') || log.status.toLowerCase() === 'shipped').length}
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-medium text-purple-800">Total Quantity</h4>
              <p className="text-2xl font-bold text-purple-600">
                {logs.reduce((sum, log) => sum + log.quantity, 0)} units
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributionLogs;