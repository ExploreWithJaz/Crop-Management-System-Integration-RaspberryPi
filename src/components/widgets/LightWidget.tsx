import React from 'react';
import { Sun } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface LightWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const LightWidget: React.FC<LightWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="text-center">
        <Sun className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800 mb-1">{sensorData.lightIntensity}%</div>
        <div className="text-sm text-gray-600">Light Intensity</div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <div 
            className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${sensorData.lightIntensity}%` }}
          ></div>
        </div>
      </div>
    </Widget>
  );
};

export default LightWidget;
