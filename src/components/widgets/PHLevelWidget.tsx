import React from 'react';
import { Eye } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface PHLevelWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const PHLevelWidget: React.FC<PHLevelWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="text-center">
        <Eye className="w-8 h-8 text-purple-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800 mb-1">{sensorData.ph}</div>
        <div className="text-sm text-gray-600">pH Level</div>
        <div className="text-xs text-gray-500 mt-2">Neutral: 6.0-7.0</div>
      </div>
    </Widget>
  );
};

export default PHLevelWidget;
