import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { Alert, Widget as WidgetType } from '@/types/dashboard';

interface AlertsWidgetProps {
  widget: WidgetType;
  alerts: Alert[];
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const AlertsWidget: React.FC<AlertsWidgetProps> = ({ 
  widget, 
  alerts, 
  isEditMode, 
  onRemove 
}) => {
  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="space-y-2">
        {alerts.map((alert, index) => (
          <div key={index} className="flex items-center justify-between p-2 bg-orange-50 rounded-lg border-l-4 border-orange-400">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <span className="text-sm">{alert.message}</span>
            </div>
            <span className="text-xs text-gray-500">{alert.time}</span>
          </div>
        ))}
      </div>
    </Widget>
  );
};

export default AlertsWidget;
