import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Package, Truck, BarChart3, FileText, AlertTriangle, Shield } from 'lucide-react';
import Header from '../shared/Header';

const ManufacturerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('manufacturerAuth') || '{}');

  const menuItems = [
    { title: 'Add Medicine', icon: Plus, path: '/manufacturer/add-medicine', color: 'from-green-500 to-green-700', description: 'Add new medicines to production' },
    { title: 'View Production', icon: Package, path: '/manufacturer/production', color: 'from-blue-500 to-blue-700', description: 'View all produced medicines' },
    { title: 'Distribute Medicines', icon: Truck, path: '/manufacturer/distribute', color: 'from-purple-500 to-purple-700', description: 'Manage medicine distribution' },
    { title: 'Track Orders', icon: BarChart3, path: '/manufacturer/track-orders', color: 'from-orange-500 to-orange-700', description: 'Monitor order status' },
    { title: 'Distribution Logs', icon: FileText, path: '/manufacturer/logs', color: 'from-teal-500 to-teal-700', description: 'View distribution history' },
    { title: 'Raw Material Alerts', icon: AlertTriangle, path: '/manufacturer/alerts', color: 'from-red-500 to-red-700', description: 'Check material inventory' },
    { title: 'Admin Only', icon: Shield, path: '/manufacturer/admin', color: 'from-gray-600 to-gray-800', description: 'Administrative functions' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header 
        title="Manufacturer Dashboard" 
        username={user.name} 
        role="Manufacturer"
        backTo="/"
      />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Production Management System</h2>
          <p className="text-gray-600">Manage your pharmaceutical manufacturing operations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer hover-scale border border-gray-100"
              onClick={() => navigate(item.path)}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center mb-6`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
              <div className="mt-4 flex items-center text-blue-600 font-medium">
                <span>Access</span>
                <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Total Production</h4>
            <p className="text-3xl font-bold text-blue-600">1,247</p>
            <p className="text-sm text-gray-500">medicines produced</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Active Orders</h4>
            <p className="text-3xl font-bold text-green-600">89</p>
            <p className="text-sm text-gray-500">orders in progress</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Distributed</h4>
            <p className="text-3xl font-bold text-purple-600">2,456</p>
            <p className="text-sm text-gray-500">units this month</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Revenue</h4>
            <p className="text-3xl font-bold text-orange-600">$45.2K</p>
            <p className="text-sm text-gray-500">this month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturerDashboard;