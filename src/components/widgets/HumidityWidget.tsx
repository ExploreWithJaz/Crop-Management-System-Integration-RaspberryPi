import React from 'react';
import { Droplets } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface HumidityWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const HumidityWidget: React.FC<HumidityWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="text-center">
        <Droplets className="w-8 h-8 text-blue-400 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800 mb-1">{sensorData.humidity}%</div>
        <div className="text-sm text-gray-600">Relative Humidity</div>
        <div className="text-xs text-gray-500 mt-2">Ideal: 60-70%</div>
      </div>
    </Widget>
  );
};

export default HumidityWidget;
