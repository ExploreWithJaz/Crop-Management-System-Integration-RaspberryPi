import { Widget } from '@/types/dashboard';

export const defaultWidgets: Widget[] = [
  { id: 1, type: 'weather', x: 0, y: 0, w: 4, h: 6, title: 'Weather Forecast' },
  { id: 2, type: 'soil-moisture', x: 4, y: 0, w: 2, h: 3, title: 'Soil Moisture' },
  { id: 3, type: 'temperature', x: 6, y: 0, w: 2, h: 3, title: 'Temperature' },
  { id: 4, type: 'nutrients', x: 8, y: 0, w: 4, h: 6, title: 'Soil Nutrients' },
  { id: 5, type: 'alerts', x: 0, y: 6, w: 6, h: 2, title: 'System Alerts' },
  { id: 6, type: 'crop-status', x: 0, y: 8, w: 12, h: 4, title: 'Crop Status' }
];

export const availableWidgets = [
  { type: 'weather', title: 'Weather Forecast', defaultSize: { w: 4, h: 6 } },
  { type: 'soil-moisture', title: 'Soil Moisture', defaultSize: { w: 2, h: 3 } },
  { type: 'temperature', title: 'Temperature', defaultSize: { w: 2, h: 3 } },
  { type: 'nutrients', title: 'Soil Nutrients', defaultSize: { w: 4, h: 6 } },
  { type: 'alerts', title: 'System Alerts', defaultSize: { w: 6, h: 2 } },
  { type: 'crop-status', title: 'Crop Status', defaultSize: { w: 12, h: 4 } },
  { type: 'humidity', title: 'Humidity', defaultSize: { w: 2, h: 3 } },
  { type: 'ph-level', title: 'pH Level', defaultSize: { w: 2, h: 3 } },
  { type: 'light', title: 'Light Intensity', defaultSize: { w: 3, h: 2 } },
  { type: 'quick-stats', title: 'Quick Stats', defaultSize: { w: 3, h: 2 } }
];

export const saveWidgetLayout = (widgets: Widget[]) => {
  localStorage.setItem('farm-dashboard-layout', JSON.stringify(widgets));
};

export const loadWidgetLayout = (): Widget[] => {
  if (typeof window === 'undefined') return defaultWidgets;
  
  try {
    const saved = localStorage.getItem('farm-dashboard-layout');
    return saved ? JSON.parse(saved) : defaultWidgets;
  } catch {
    return defaultWidgets;
  }
};
