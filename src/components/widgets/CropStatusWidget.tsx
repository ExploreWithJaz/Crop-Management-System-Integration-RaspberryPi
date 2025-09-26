import React from 'react';
import { TrendingUp, Calendar } from 'lucide-react';
import Widget from '@/components/ui/Widget';
import { CropStatus, Widget as WidgetType } from '@/types/dashboard';

interface CropStatusWidgetProps {
  widget: WidgetType;
  cropStatus: CropStatus[];
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const CropStatusWidget: React.FC<CropStatusWidgetProps> = ({ 
  widget, 
  cropStatus, 
  isEditMode, 
  onRemove 
}) => {
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'Excellent': return 'text-green-600 bg-green-100';
      case 'Good': return 'text-blue-600 bg-blue-100';
      case 'Fair': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-red-600 bg-red-100';
    }
  };

  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cropStatus.map((crop, index) => (
          <div key={index} className="p-3 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-sm">{crop.crop}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(crop.health)}`}>
                {crop.health}
              </span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span>{crop.stage}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-blue-600" />
                <span>Day {crop.days}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Widget>
  );
};

export default CropStatusWidget;
