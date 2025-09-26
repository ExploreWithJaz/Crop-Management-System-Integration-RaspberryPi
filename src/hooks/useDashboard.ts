import { useState, useEffect } from 'react';
import { Layout } from 'react-grid-layout';
import { Widget } from '@/types/dashboard';
import { defaultWidgets } from '@/utils/widgetConfig';

export const useDashboard = () => {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('lg');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isEditMode, setIsEditMode] = useState(false);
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

  const handleToggleEditMode = () => {
    setIsEditMode(!isEditMode);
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
    widgets,
    handleRemoveWidget,
    handleToggleEditMode,
    onLayoutChange,
    onBreakpointChange
  };
};