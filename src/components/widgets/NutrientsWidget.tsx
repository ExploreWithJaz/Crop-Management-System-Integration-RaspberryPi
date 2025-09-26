import React from 'react';
import Widget from '@/components/ui/Widget';
import { SensorData, Widget as WidgetType } from '@/types/dashboard';

interface NutrientsWidgetProps {
  widget: WidgetType;
  sensorData: SensorData;
  isEditMode: boolean;
  onRemove?: (id: number) => void;
}

const NutrientsWidget: React.FC<NutrientsWidgetProps> = ({ 
  widget, 
  sensorData, 
  isEditMode, 
  onRemove 
}) => {
  const nutrients = [
    { name: 'Nitrogen', value: sensorData.nitrogen, color: 'bg-yellow-500', unit: 'ppm' },
    { name: 'Phosphorus', value: sensorData.phosphorus, color: 'bg-orange-500', unit: 'ppm' },
    { name: 'Potassium', value: sensorData.potassium, color: 'bg-purple-500', unit: 'ppm' }
  ];

  return (
    <Widget widget={widget} isEditMode={isEditMode} onRemove={onRemove}>
      <div className="space-y-3">
        {nutrients.map((nutrient, index) => (
          <div key={index} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">{nutrient.name}</span>
              <span className="text-sm text-gray-600">{nutrient.value} {nutrient.unit}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${nutrient.color} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${nutrient.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Widget>
  );
};

export default NutrientsWidget;
