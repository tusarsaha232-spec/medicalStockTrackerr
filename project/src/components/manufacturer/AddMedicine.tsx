import React, { useState } from 'react';
import { Plus, Save } from 'lucide-react';
import Header from '../shared/Header';

const AddMedicine: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    composition: '',
    batchNumber: '',
    productionDate: '',
    expiryDate: '',
    unitPrice: '',
    shelfLife: '',
    packagingType: '',
    safetyInstructions: '',
    description: ''
  });

  const [suggestions] = useState({
    types: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Cream', 'Ointment', 'Drops', 'Inhaler', 'Patch', 'Gel'],
    packaging: ['Bottle', 'Blister Pack', 'Vial', 'Tube', 'Strip', 'Box', 'Sachet', 'Pouch'],
    compositions: ['Paracetamol 500mg', 'Ibuprofen 400mg', 'Amoxicillin 250mg', 'Cetirizine 10mg', 'Aspirin 325mg']
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create new medicine object
    const newMedicine = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.unitPrice),
      stock: 0, // Initial stock is 0 for new production
      manufactureDate: formData.productionDate,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage (simulate database)
    const existingMedicines = JSON.parse(localStorage.getItem('manufacturerMedicines') || '[]');
    existingMedicines.push(newMedicine);
    localStorage.setItem('manufacturerMedicines', JSON.stringify(existingMedicines));

    // Show success message
    alert('Medicine added successfully!');
    
    // Reset form
    setFormData({
      name: '',
      type: '',
      composition: '',
      batchNumber: '',
      productionDate: '',
      expiryDate: '',
      unitPrice: '',
      shelfLife: '',
      packagingType: '',
      safetyInstructions: '',
      description: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 relative z-10">
      <Header title="Add New Medicine" backTo="/manufacturer/dashboard" />
      
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-700 rounded-xl flex items-center justify-center">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Add New Medicine</h2>
              <p className="text-gray-600">Enter medicine details for production</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Medicine Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter medicine name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Medicine Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select type</option>
                  {suggestions.types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Composition/Formula *</label>
                <input
                  type="text"
                  name="composition"
                  value={formData.composition}
                  onChange={handleInputChange}
                  placeholder="e.g., Paracetamol 500mg"
                  required
                  list="compositions"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <datalist id="compositions">
                  {suggestions.compositions.map(comp => (
                    <option key={comp} value={comp} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Batch Number *</label>
                <input
                  type="text"
                  name="batchNumber"
                  value={formData.batchNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., BT-2024-001"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Production Date *</label>
                <input
                  type="date"
                  name="productionDate"
                  value={formData.productionDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date *</label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unit Price ($) *</label>
                <input
                  type="number"
                  name="unitPrice"
                  value={formData.unitPrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Shelf Life (months)</label>
                <input
                  type="number"
                  name="shelfLife"
                  value={formData.shelfLife}
                  onChange={handleInputChange}
                  placeholder="e.g., 24"
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Packaging Type</label>
                <select
                  name="packagingType"
                  value={formData.packagingType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select packaging</option>
                  {suggestions.packaging.map(pkg => (
                    <option key={pkg} value={pkg}>{pkg}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Safety Instructions</label>
              <textarea
                name="safetyInstructions"
                value={formData.safetyInstructions}
                onChange={handleInputChange}
                placeholder="Enter safety instructions and warnings"
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Additional description and notes"
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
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
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg hover:from-green-600 hover:to-green-800 transition-all flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Add Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMedicine;