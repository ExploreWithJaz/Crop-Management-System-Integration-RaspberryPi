import React, { useState } from 'react';
import { X, Plus, Trash2, Eye, EyeOff, ChevronDown, ChevronRight } from 'lucide-react';
import { Widget } from '@/types/dashboard';
import { availableWidgets } from '@/utils/widgetConfig';
import { widgetCategories, getCategoryForWidget } from '@/config/widgetCategories';

interface WidgetSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  widgets: Widget[];
  onAddWidget: (widgetType: string) => void;
  onRemoveWidget: (widgetId: number) => void;
  onToggleWidget: (widgetId: number) => void;
}

const WidgetSidebar: React.FC<WidgetSidebarProps> = ({
  isOpen,
  onClose,
  widgets,
  onAddWidget,
  onRemoveWidget,
  onToggleWidget
}) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['monitoring', 'status']);
  const [activeTab, setActiveTab] = useState<'add' | 'manage'>('add');

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const getAvailableWidgetsByCategory = (categoryId: string) => {
    const category = widgetCategories.find(cat => cat.id === categoryId);
    if (!category) return [];
    
    return availableWidgets.filter(widget => 
      category.widgets.includes(widget.type)
    );
  };

  const getExistingWidgetsByCategory = (categoryId: string) => {
    const category = widgetCategories.find(cat => cat.id === categoryId);
    if (!category) return [];
    
    return widgets.filter(widget => 
      category.widgets.includes(widget.type)
    );
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-80 lg:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
            <h2 className="text-xl font-bold text-gray-800">Widget Manager</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('add')}
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'add'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Add Widgets
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'manage'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Manage ({widgets.length})
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === 'add' ? (
              /* Add Widgets Tab */
              <div className="space-y-4">
                <p className="text-sm text-gray-600 mb-4">
                  Add new widgets to your dashboard organized by category.
                </p>
                
                {widgetCategories.map(category => (
                  <div key={category.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleCategory(category.id)}
                      className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors rounded-t-lg border-b border-gray-200"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-800">{category.title}</h3>
                          <p className="text-xs text-gray-600 mt-1">{category.description}</p>
                        </div>
                        {expandedCategories.includes(category.id) ? (
                          <ChevronDown className="w-4 h-4 text-gray-600" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-600" />
                        )}
                      </div>
                    </button>
                    
                    {expandedCategories.includes(category.id) && (
                      <div className="p-4 space-y-2">
                        {getAvailableWidgetsByCategory(category.id).map(widget => {
                          const existingCount = widgets.filter(w => w.type === widget.type).length;
                          return (
                            <div
                              key={widget.type}
                              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                            >
                              <div>
                                <h4 className="text-sm font-medium text-gray-800">{widget.title}</h4>
                                {existingCount > 0 && (
                                  <p className="text-xs text-gray-500">{existingCount} active</p>
                                )}
                              </div>
                              <button
                                onClick={() => onAddWidget(widget.type)}
                                className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* Manage Widgets Tab */
              <div className="space-y-4">
                <p className="text-sm text-gray-600 mb-4">
                  Manage existing widgets on your dashboard.
                </p>
                
                {widgetCategories.map(category => {
                  const categoryWidgets = getExistingWidgetsByCategory(category.id);
                  if (categoryWidgets.length === 0) return null;
                  
                  return (
                    <div key={category.id} className="border border-gray-200 rounded-lg">
                      <button
                        onClick={() => toggleCategory(`manage-${category.id}`)}
                        className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors rounded-t-lg border-b border-gray-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-800">{category.title}</h3>
                            <p className="text-xs text-gray-600 mt-1">
                              {categoryWidgets.length} widget{categoryWidgets.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                          {expandedCategories.includes(`manage-${category.id}`) ? (
                            <ChevronDown className="w-4 h-4 text-gray-600" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-gray-600" />
                          )}
                        </div>
                      </button>
                      
                      {expandedCategories.includes(`manage-${category.id}`) && (
                        <div className="p-4 space-y-2">
                          {categoryWidgets.map(widget => (
                            <div
                              key={widget.id}
                              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                            >
                              <div>
                                <h4 className="text-sm font-medium text-gray-800">{widget.title}</h4>
                                <p className="text-xs text-gray-500">
                                  Position: {widget.x}, {widget.y} • Size: {widget.w}x{widget.h}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => onToggleWidget(widget.id)}
                                  className="p-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                                  title="Toggle visibility"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => onRemoveWidget(widget.id)}
                                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                                  title="Remove widget"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {widgets.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No widgets added yet.</p>
                    <button
                      onClick={() => setActiveTab('add')}
                      className="mt-2 text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Add your first widget →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default WidgetSidebar;