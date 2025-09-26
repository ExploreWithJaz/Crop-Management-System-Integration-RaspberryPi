import React from 'react';
import { Sun, Cloud, Droplets, Wind } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { WeatherData, Widget as WidgetType } from '@/types/dashboard';

interface WeatherWidgetProps {
  widget: WidgetType;
  weatherData: WeatherData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ 
  widget, 
  weatherData, 
  isEditMode, 
  onRemove 
}) => {
  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="w-4 h-4 text-yellow-500" />;
      case 'cloudy': return <Cloud className="w-4 h-4 text-gray-500" />;
      case 'rainy': return <Droplets className="w-4 h-4 text-blue-500" />;
      default: return <Sun className="w-4 h-4 text-yellow-500" />;
    }
  };

  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="space-y-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-3xl font-bold text-gray-800">{weatherData.current.temp}°C</div>
          <div className="text-gray-600">{weatherData.current.condition}</div>
          <div className="flex justify-center gap-4 mt-2 text-sm">
            <span className="flex items-center gap-1">
              <Wind className="w-4 h-4" /> {weatherData.current.windSpeed}km/h
            </span>
          </div>
        </div>
        <div className="space-y-2">
          {weatherData.forecast.slice(0, 3).map((day, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                {getConditionIcon(day.condition)}
                <span className="text-sm font-medium">{day.day}</span>
              </div>
              <div className="text-sm">
                <span className="font-semibold">{day.high}°/{day.low}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Widget>
  );
};

export default WeatherWidget;
