import React, { useState } from 'react';
import { Shield, Users, Activity, Key, UserX } from 'lucide-react';
import Header from '../shared/Header';

const AdminPanel: React.FC = () => {
  const [users] = useState([
    { id: 1, username: 'john_manufacturer', email: 'john@pharma.com', phone: '+1-555-0101', role: 'Manager', loginTime: '2024-12-30 09:15:00' },
    { id: 2, username: 'sarah_production', email: 'sarah@pharma.com', phone: '+1-555-0102', role: 'Employee', loginTime: '2024-12-30 08:30:00' },
    { id: 3, username: 'mike_quality', email: 'mike@pharma.com', phone: '+1-555-0103', role: 'Employee', loginTime: '2024-12-30 07:45:00' }
  ]);

  const [auditLogs] = useState([
    { id: 1, user: 'john_manufacturer', action: 'Added medicine: Paracetamol', timestamp: '2024-12-30 10:30:00' },
    { id: 2, user: 'sarah_production', action: 'Updated batch: BT-2024-001', timestamp: '2024-12-30 09:45:00' },
    { id: 3, user: 'mike_quality', action: 'Distributed medicine to PUR-001', timestamp: '2024-12-30 09:15:00' },
    { id: 4, user: 'john_manufacturer', action: 'Added raw material alert', timestamp: '2024-12-30 08:30:00' }
  ]);

  const handleResetPassword = (userId: number) => {
    alert(`Password reset initiated for user ID: ${userId}`);
  };

  const handleDeactivateUser = (userId: number) => {
    alert(`User deactivation initiated for user ID: ${userId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Admin Panel" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Administrative Dashboard</h2>
              <p className="text-gray-600">Manage users and monitor system activity</p>
            </div>
          </div>

          {/* Admin Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-blue-600" />
                <div>
                  <h3 className="text-lg font-semibold text-blue-800">Total Users</h3>
                  <p className="text-2xl font-bold text-blue-600">{users.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="flex items-center gap-3">
                <Activity className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-semibold text-green-800">Active Sessions</h3>
                  <p className="text-2xl font-bold text-green-600">3</p>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="flex items-center gap-3">
                <Activity className="w-8 h-8 text-purple-600" />
                <div>
                  <h3 className="text-lg font-semibold text-purple-800">Recent Actions</h3>
                  <p className="text-2xl font-bold text-purple-600">{auditLogs.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Management */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              Registered Users
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      User Details
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Last Login
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-800">{user.username}</div>
                          <div className="text-sm text-gray-500">ID: USR-{user.id.toString().padStart(3, '0')}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-800">{user.email}</div>
                          <div className="text-sm text-gray-500">{user.phone}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role === 'Manager' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">{user.loginTime}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleResetPassword(user.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-yellow-50 hover:bg-yellow-100 text-yellow-600 rounded-lg transition-colors text-sm"
                          >
                            <Key className="w-4 h-4" />
                            Reset
                          </button>
                          <button
                            onClick={() => handleDeactivateUser(user.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors text-sm"
                          >
                            <UserX className="w-4 h-4" />
                            Deactivate
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Audit Trail */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6 text-green-600" />
              Activity Audit Trail
            </h3>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{log.action}</p>
                        <p className="text-sm text-gray-500">by {log.user}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">{log.timestamp}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">Security Note</h4>
                <p className="text-sm text-yellow-700">
                  All user actions are logged for security and compliance purposes. 
                  Suspicious activities are automatically flagged for review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;