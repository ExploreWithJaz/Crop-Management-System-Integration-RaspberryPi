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
      // Remove the grid styling that conflicts with react-grid-layout
    >
      <div className="p-3 h-full flex flex-col">  {/* Reduce padding from p-4 to p-3 */}
        <div className="flex items-center justify-between mb-2">  {/* Reduce margin from mb-3 to mb-2 */}
          <h3 className="font-semibold text-gray-800 text-xs">{widget.title}</h3>  {/* Reduce font size */}
          {isEditMode && onRemove && (
            <button 
              onClick={() => onRemove(widget.id)}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <X className="w-3 h-3" />  {/* Reduce icon size */}
            </button>
          )}
        </div>
        <div className="flex-1 overflow-hidden">  {/* Add overflow-hidden */}
          {children}
        </div>
      </div>
    </div>
  );
};

export default Widget;