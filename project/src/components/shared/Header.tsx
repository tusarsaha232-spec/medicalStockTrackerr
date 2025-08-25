import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';
import BackButton from './BackButton';

interface HeaderProps {
  title: string;
  username?: string;
  role?: string;
  onLogout?: () => void;
  showBack?: boolean;
  backTo?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  username, 
  role, 
  onLogout, 
  showBack = true,
  backTo 
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    if (onLogout) onLogout();
  };

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          {showBack && <BackButton to={backTo} />}
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        </div>
        
        {username && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <User className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-800">Welcome, {username}</p>
                {role && <p className="text-sm text-gray-600">{role}</p>}
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;