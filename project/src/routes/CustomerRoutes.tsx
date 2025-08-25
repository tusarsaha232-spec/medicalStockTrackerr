import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CustomerDashboard from '../components/customer/CustomerDashboard';
import SearchResults from '../components/customer/SearchResults';
import MedicineDetails from '../components/shared/MedicineDetails';

const CustomerRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<CustomerDashboard />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/medicine/:id" element={<MedicineDetails />} />
    </Routes>
  );
};

export default CustomerRoutes;