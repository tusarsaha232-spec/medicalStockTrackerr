import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PurchaserAuth from '../components/purchaser/PurchaserAuth';
import PurchaserDashboard from '../components/purchaser/PurchaserDashboard';
import AvailableMedicines from '../components/purchaser/AvailableMedicines';
import ListMedicine from '../components/purchaser/ListMedicine';
import ExpiryLowStock from '../components/purchaser/ExpiryLowStock';
import AdminOnly from '../components/purchaser/AdminOnly';
import MedicineDetails from '../components/shared/MedicineDetails';
import BusinessAnalytics from '../components/purchaser/BusinessAnalytics';

const PurchaserRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<PurchaserAuth />} />
      <Route path="/dashboard" element={<PurchaserDashboard />} />
      <Route path="/medicines" element={<AvailableMedicines />} />
      <Route path="/add-medicine" element={<ListMedicine />} />
      <Route path="/alerts" element={<ExpiryLowStock />} />
      <Route path="/analytics" element={<BusinessAnalytics />} />
      <Route path="/startup/16" element={<AdminOnly />} />
      <Route path="/medicine/:id" element={<MedicineDetails />} />
    </Routes>
  );
};

export default PurchaserRoutes;