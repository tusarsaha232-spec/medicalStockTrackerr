import React, { useState, useEffect } from 'react';
import { BarChart3, Package, Clock, CheckCircle, Truck } from 'lucide-react';
import Header from '../shared/Header';

interface Order {
  id: number;
  purchaserId: string;
  medicine: string;
  quantity: number;
  orderDate: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  priority: 'Low' | 'Medium' | 'High';
}

const TrackOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Mock orders data
    const mockOrders: Order[] = [
      {
        id: 1001,
        purchaserId: 'PUR-001',
        medicine: 'Paracetamol',
        quantity: 500,
        orderDate: '2024-12-28',
        status: 'Shipped',
        priority: 'High'
      },
      {
        id: 1002,
        purchaserId: 'PUR-002',
        medicine: 'Ibuprofen',
        quantity: 250,
        orderDate: '2024-12-29',
        status: 'Processing',
        priority: 'Medium'
      },
      {
        id: 1003,
        purchaserId: 'PUR-003',
        medicine: 'Aspirin',
        quantity: 300,
        orderDate: '2024-12-30',
        status: 'Pending',
        priority: 'Low'
      },
      {
        id: 1004,
        purchaserId: 'PUR-001',
        medicine: 'Cough Syrup',
        quantity: 100,
        orderDate: '2024-12-25',
        status: 'Delivered',
        priority: 'Medium'
      },
      {
        id: 1005,
        purchaserId: 'PUR-004',
        medicine: 'Amoxicillin',
        quantity: 150,
        orderDate: '2024-12-30',
        status: 'Shipped',
        priority: 'High'
      }
    ];
    
    setOrders(mockOrders);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'Processing': return <Package className="w-5 h-5 text-blue-500" />;
      case 'Shipped': return <Truck className="w-5 h-5 text-purple-500" />;
      case 'Delivered': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Processing': return 'bg-blue-100 text-blue-800';
      case 'Shipped': return 'bg-purple-100 text-purple-800';
      case 'Delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-orange-100 text-orange-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Order Tracking" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { status: 'Pending', color: 'yellow', icon: Clock },
            { status: 'Processing', color: 'blue', icon: Package },
            { status: 'Shipped', color: 'purple', icon: Truck },
            { status: 'Delivered', color: 'green', icon: CheckCircle },
          ].map(({ status, color, icon: Icon }) => (
            <div key={status} className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-6 h-6 text-${color}-600`} />
                <h3 className="font-medium text-gray-800">{status}</h3>
              </div>
              <p className={`text-2xl font-bold text-${color}-600`}>
                {statusCounts[status] || 0}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-700 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Order Management</h2>
              <p className="text-gray-600">Track and manage incoming orders</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Order Details
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Medicine
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-800">#{order.id}</div>
                        <div className="text-sm text-gray-500">From: {order.purchaserId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">{order.medicine}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">{order.quantity} units</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(order.priority)}`}>
                        {order.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-800">{order.orderDate}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Order Statistics */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800">Total Orders</h4>
              <p className="text-2xl font-bold text-blue-600">{orders.length}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-800">Completed</h4>
              <p className="text-2xl font-bold text-green-600">{statusCounts['Delivered'] || 0}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h4 className="font-medium text-orange-800">High Priority</h4>
              <p className="text-2xl font-bold text-orange-600">
                {orders.filter(order => order.priority === 'High').length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrders;