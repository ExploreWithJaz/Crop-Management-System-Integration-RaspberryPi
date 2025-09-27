import { useState, useEffect } from 'react';
import { Layout } from 'react-grid-layout';
import { Widget } from '@/types/dashboard';
import { defaultWidgets, availableWidgets } from '@/utils/widgetConfig';

export const useDashboard = () => {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('lg');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>(defaultWidgets);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRemoveWidget = (widgetId: number) => {
    setWidgets(widgets.filter(w => w.id !== widgetId));
  };

  const handleAddWidget = (widgetType: string) => {
    const widgetTemplate = availableWidgets.find(w => w.type === widgetType);
    if (!widgetTemplate) return;

    const newWidget: Widget = {
      id: Date.now(),
      type: widgetType,
      title: widgetType === 'title' ? 'Edit Title' : widgetTemplate.title,
      x: 0,
      y: 0,
      w: widgetTemplate.defaultSize.w,
      h: widgetTemplate.defaultSize.h
    };

    setWidgets(prev => [...prev, newWidget]);
  };

  const handleToggleWidget = (widgetId: number) => {
    // For now, this could toggle visibility or other properties
    // You might want to add a 'visible' property to Widget interface
    console.log('Toggle widget:', widgetId);
  };

  const handleToggleEditMode = () => {
    setIsEditMode(!isEditMode);
    if (!isEditMode) {
      setIsSidebarOpen(true);
    } else {
      setIsSidebarOpen(false);
    }
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

    const handleTitleChange = (widgetId: number, newTitle: string) => {
    setWidgets(prev => prev.map(widget => 
      widget.id === widgetId 
        ? { ...widget, title: newTitle }
        : widget
    ));
  };

  const onLayoutChange = (layout: Layout[], layouts: { [key: string]: Layout[] }) => {
    const updatedWidgets = widgets.map(widget => {
      const layoutItem = layout.find(item => item.i === widget.id.toString());
      return layoutItem
        ? { ...widget, x: layoutItem.x, y: layoutItem.y, w: layoutItem.w, h: layoutItem.h }
        : widget;
    });
    setWidgets(updatedWidgets);
  };

  const onBreakpointChange = (breakpoint: string) => {
    setCurrentBreakpoint(breakpoint);
  };

  return {
    currentBreakpoint,
    currentTime,
    isEditMode,
    isSidebarOpen,
    widgets,
    handleRemoveWidget,
    handleAddWidget,
    handleToggleWidget,
    handleTitleChange,
    handleToggleEditMode,
    handleCloseSidebar,
    onLayoutChange,
    onBreakpointChange
  };
};