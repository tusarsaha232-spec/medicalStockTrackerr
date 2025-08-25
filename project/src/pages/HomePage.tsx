import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Factory, ShoppingCart, User, Stethoscope } from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const panels = [
    {
      title: 'Manufacturer',
      icon: Factory,
      description: 'Manage production, distribution, and supply chain',
      color: 'from-blue-500 to-blue-700',
      path: '/manufacturer',
    },
    {
      title: 'Purchaser',
      icon: ShoppingCart,
      description: 'Stock management, orders, and inventory tracking',
      color: 'from-green-500 to-green-700',
      path: '/purchaser',
    },
    {
      title: 'Customer',
      icon: User,
      description: 'Find medicines, check availability, and book orders',
      color: 'from-purple-500 to-purple-700',
      path: '/customer',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in">
          <div className="flex items-center justify-center mb-6">
            <Stethoscope className="w-16 h-16 text-blue-600 mr-4" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MediTrack Pro
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete healthcare management system for manufacturers, purchasers, and customers
          </p>
        </div>

        {/* Panel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {panels.map((panel, index) => (
            <div
              key={panel.title}
              className={`fade-in hover-scale cursor-pointer group`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => navigate(panel.path)}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl border border-white/30">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${panel.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <panel.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {panel.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {panel.description}
                </p>
                <div className="mt-6 flex items-center text-blue-600 font-medium">
                  <span>Get Started</span>
                  <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              'Real-time Stock Tracking',
              'QR Code Generation',
              'Analytics Dashboard',
              'Multi-role Access Control'
            ].map((feature, index) => (
              <div key={feature} className="bg-white/60 backdrop-blur-sm rounded-xl p-6 hover-glow">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <h4 className="font-semibold text-gray-800">{feature}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;