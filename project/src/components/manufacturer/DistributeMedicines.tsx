import React, { useState } from 'react';
import { Truck, Send } from 'lucide-react';
import Header from '../shared/Header';

const DistributeMedicines: React.FC = () => {
  const [formData, setFormData] = useState({
    medicine: '',
    quantity: '',
    purchaserId: '',
    date: new Date().toISOString().split('T')[0],
    trackingId: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate tracking ID if not provided
    const trackingId = formData.trackingId || `TRK-${Date.now()}`;
    
    const distribution = {
      id: Date.now(),
      ...formData,
      trackingId,
      status: 'Shipped',
      timestamp: new Date().toISOString()
    };

    // Save distribution record
    const distributions = JSON.parse(localStorage.getItem('distributions') || '[]');
    distributions.push(distribution);
    localStorage.setItem('distributions', JSON.stringify(distributions));

    alert(`Medicine distributed successfully! Tracking ID: ${trackingId}`);
    
    // Reset form
    setFormData({
      medicine: '',
      quantity: '',
      purchaserId: '',
      date: new Date().toISOString().split('T')[0],
      trackingId: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Distribute Medicines" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Distribute Medicines</h2>
              <p className="text-gray-600">Dispatch medicines to purchasers</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Medicine *</label>
                <select
                  name="medicine"
                  value={formData.medicine}
                  onChange={(e) => setFormData({...formData, medicine: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select a medicine</option>
                  <option value="Paracetamol">Paracetamol</option>
                  <option value="Ibuprofen">Ibuprofen</option>
                  <option value="Aspirin">Aspirin</option>
                  <option value="Amoxicillin">Amoxicillin</option>
                  <option value="Cough Syrup">Cough Syrup</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  placeholder="Enter quantity"
                  required
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchaser ID *</label>
                <input
                  type="text"
                  name="purchaserId"
                  value={formData.purchaserId}
                  onChange={(e) => setFormData({...formData, purchaserId: e.target.value})}
                  placeholder="e.g., PUR-001"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dispatch Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Tracking ID (Optional)</label>
                <input
                  type="text"
                  name="trackingId"
                  value={formData.trackingId}
                  onChange={(e) => setFormData({...formData, trackingId: e.target.value})}
                  placeholder="Auto-generated if left empty"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                <p className="text-sm text-gray-500 mt-1">Leave empty to auto-generate tracking ID</p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-3">Distribution Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Medicine:</span>
                  <span className="font-medium">{formData.medicine || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium">{formData.quantity || '0'} units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Purchaser:</span>
                  <span className="font-medium">{formData.purchaserId || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dispatch Date:</span>
                  <span className="font-medium">{formData.date}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-lg hover:from-purple-600 hover:to-purple-800 transition-all flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Dispatch Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DistributeMedicines;