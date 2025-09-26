import React from 'react';
import Widget from '@/components/ui/Widget';
import { Widget as WidgetType } from '@/types/dashboard';

interface QuickStatsWidgetProps {
  widget: WidgetType;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const QuickStatsWidget: React.FC<QuickStatsWidgetProps> = ({ 
  widget, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="p-2 bg-green-50 rounded">
          <div className="text-lg font-bold text-green-600">4</div>
          <div className="text-xs text-gray-600">Active Crops</div>
        </div>
        <div className="p-2 bg-blue-50 rounded">
          <div className="text-lg font-bold text-blue-600">12</div>
          <div className="text-xs text-gray-600">Sensors Online</div>
        </div>
        <div className="p-2 bg-yellow-50 rounded">
          <div className="text-lg font-bold text-yellow-600">98%</div>
          <div className="text-xs text-gray-600">System Health</div>
        </div>
        <div className="p-2 bg-purple-50 rounded">
          <div className="text-lg font-bold text-purple-600">2</div>
          <div className="text-xs text-gray-600">Alerts</div>
        </div>
      </div>
    </Widget>
  );
};

export default QuickStatsWidget;
