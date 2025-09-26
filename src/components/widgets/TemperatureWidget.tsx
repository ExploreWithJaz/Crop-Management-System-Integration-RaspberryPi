import React from 'react';
import { Thermometer } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface TemperatureWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const TemperatureWidget: React.FC<TemperatureWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="text-center">
        <Thermometer className="w-8 h-8 text-red-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800 mb-1">{sensorData.airTemp}°C</div>
        <div className="text-sm text-gray-600">Air Temperature</div>
        <div className="text-lg font-semibold text-gray-700 mt-2">{sensorData.soilTemp}°C</div>
        <div className="text-xs text-gray-600">Soil Temperature</div>
      </div>
    </Widget>
  );
};

export default TemperatureWidget;
