import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ManufacturerRoutes from './routes/ManufacturerRoutes';
import PurchaserRoutes from './routes/PurchaserRoutes';
import CustomerRoutes from './routes/CustomerRoutes';
import AnimatedBackground from './components/AnimatedBackground';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <AnimatedBackground />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/manufacturer/*" element={<ManufacturerRoutes />} />
          <Route path="/purchaser/*" element={<PurchaserRoutes />} />
          <Route path="/customer/*" element={<CustomerRoutes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;