import React, { ReactNode } from 'react';
import { X } from 'lucide-react';

interface WidgetProps {
  widget: {
    id: number;
    title: string;
    w: number;
    h: number;
  };
  isEditMode: boolean;
  onRemove?: (id: number) => void;
  children: ReactNode;
}

const Widget: React.FC<WidgetProps> = ({ widget, isEditMode, onRemove, children }) => {
  return (
    <div 
      className={`bg-white rounded-xl shadow-lg border-2 transition-all duration-200 hover:shadow-xl h-full ${
        isEditMode ? 'border-blue-300' : 'border-transparent'
      }`}
    >
      <div className="p-3 h-full flex flex-col"> 
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-800 text-xs">{widget.title}</h3>
          {isEditMode && onRemove && (
            <button 
              onClick={() => onRemove(widget.id)}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Widget;