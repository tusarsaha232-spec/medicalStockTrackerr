import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ManufacturerAuth from '../components/manufacturer/ManufacturerAuth';
import ManufacturerDashboard from '../components/manufacturer/ManufacturerDashboard';
import AddMedicine from '../components/manufacturer/AddMedicine';
import ViewProduction from '../components/manufacturer/ViewProduction';
import DistributeMedicines from '../components/manufacturer/DistributeMedicines';
import TrackOrders from '../components/manufacturer/TrackOrders';
import DistributionLogs from '../components/manufacturer/DistributionLogs';
import RawMaterialAlerts from '../components/manufacturer/RawMaterialAlerts';
import AdminPanel from '../components/manufacturer/AdminPanel';
import MedicineDetails from '../components/shared/MedicineDetails';

const ManufacturerRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<ManufacturerAuth />} />
      <Route path="/dashboard" element={<ManufacturerDashboard />} />
      <Route path="/add-medicine" element={<AddMedicine />} />
      <Route path="/production" element={<ViewProduction />} />
      <Route path="/distribute" element={<DistributeMedicines />} />
      <Route path="/track-orders" element={<TrackOrders />} />
      <Route path="/logs" element={<DistributionLogs />} />
      <Route path="/alerts" element={<RawMaterialAlerts />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/medicine/:id" element={<MedicineDetails />} />
    </Routes>
  );
};

export default ManufacturerRoutes;