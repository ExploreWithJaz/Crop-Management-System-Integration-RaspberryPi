import React, { useState, useRef, useEffect } from 'react';
import { Edit3, Check, X } from 'lucide-react';
import { Widget } from '@/types/dashboard';

interface TitleWidgetProps {
  widget: Widget;
  isEditMode: boolean;
  onRemove: (id: number) => void;
  onTitleChange?: (id: number, newTitle: string) => void;
}

const TitleWidget: React.FC<TitleWidgetProps> = ({ 
  widget, 
  isEditMode, 
  onRemove,
  onTitleChange 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(widget.title || 'Edit Title');
  const [currentTitle, setCurrentTitle] = useState(widget.title || 'Edit Title');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleStartEdit = () => {
    setIsEditing(true);
    setTempTitle(currentTitle);
  };

  const handleSaveEdit = () => {
    const trimmedTitle = tempTitle.trim();
    if (trimmedTitle && trimmedTitle !== currentTitle) {
      setCurrentTitle(trimmedTitle);
      onTitleChange?.(widget.id, trimmedTitle);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setTempTitle(currentTitle);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempTitle(e.target.value);
  };

  return (
    <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 p-4 relative group">
      {/* Remove button (only in edit mode) */}
      {isEditMode && (
        <button
          onClick={() => onRemove(widget.id)}
          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-red-600"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="flex items-center justify-center h-full">
        {isEditing ? (
          // Edit mode
          <div className="flex items-center gap-2 w-full max-w-md">
            <input
              ref={inputRef}
              type="text"
              value={tempTitle}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onBlur={handleSaveEdit}
              className="flex-1 text-lg font-bold text-gray-800 text-center bg-transparent border-b-2 border-blue-500 outline-none px-2 py-1"
              placeholder="Enter title..."
              maxLength={50}
            />
            <div className="flex gap-1">
              <button
                onClick={handleSaveEdit}
                className="p-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancelEdit}
                className="p-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          // Display mode
          <div 
            className={`flex items-center gap-2 cursor-pointer group/title ${
              isEditMode ? 'hover:bg-gray-50 rounded p-2' : ''
            }`}
            onClick={handleStartEdit}
          >
            <h2 className={`font-bold text-gray-800 text-center select-none ${
              // Dynamic text size based on widget width
              widget.w >= 6 ? 'text-2xl' : widget.w >= 4 ? 'text-xl' : 'text-lg'
            }`}>
              {currentTitle}
            </h2>
            {isEditMode && (
              <Edit3 className="w-4 h-4 text-gray-400 opacity-0 group-hover/title:opacity-100 transition-opacity" />
            )}
          </div>
        )}
      </div>

      {/* Subtle decoration */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-60"></div>
    </div>
  );
};

export default TitleWidget;