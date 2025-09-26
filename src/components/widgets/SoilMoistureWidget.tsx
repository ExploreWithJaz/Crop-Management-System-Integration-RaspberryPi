import React from 'react';
import { Droplets } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface SoilMoistureWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const SoilMoistureWidget: React.FC<SoilMoistureWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="text-center">
        <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800 mb-2">{sensorData.soilMoisture}%</div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-blue-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${sensorData.soilMoisture}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-600 mt-2">Optimal: 60-80%</div>
      </div>
    </Widget>
  );
};

export default SoilMoistureWidget;
