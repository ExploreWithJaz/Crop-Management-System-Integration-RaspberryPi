import React from 'react';
import { Leaf, MapPin, Settings } from 'lucide-react';
import { WeatherData } from '@/types/dashboard';

interface HeaderProps {
  currentTime: Date;
  weatherData: WeatherData;
  isEditMode: boolean;
  onToggleEditMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentTime, 
  weatherData, 
  isEditMode, 
  onToggleEditMode 
}) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between bg-white rounded-lg shadow-lg p-4">
        <div className="flex items-center gap-4">
          <Leaf className="w-8 h-8 text-green-600" />
          <div>
            <h1 className="text-sm sm:text-2xl font-bold text-gray-800">Crop Management System</h1>
            <p className="text-gray-600 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Farm Location • {currentTime.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-base sm:text-2xl font-bold text-gray-800">{weatherData.current.temp}°C</div>
            <div className="text-xs sm:text-sm text-gray-600">{weatherData.current.condition}</div>
          </div>
          <button
            onClick={onToggleEditMode}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              isEditMode 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:block">{isEditMode ? 'Exit Edit' : 'Edit Layout'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
