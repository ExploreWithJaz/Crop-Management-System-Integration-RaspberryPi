import { Widget } from '@/types/dashboard';

export const defaultWidgets: Widget[] = [
  { id: 1, type: 'weather', x: 0, y: 0, w: 4, h: 6, title: 'Weather Forecast' },
  { id: 2, type: 'soil-moisture', x: 4, y: 0, w: 2, h: 3, title: 'Soil Moisture' },
  { id: 3, type: 'temperature', x: 6, y: 0, w: 2, h: 3, title: 'Temperature' },
  { id: 4, type: 'nutrients', x: 8, y: 0, w: 4, h: 4, title: 'Soil Nutrients' },
  { id: 5, type: 'alerts', x: 0, y: 6, w: 6, h: 3, title: 'System Alerts' },
  { id: 6, type: 'crop-status', x: 0, y: 9, w: 12, h: 3, title: 'Crop Status' },
  { id: 7, type: 'humidity', x: 4, y: 3, w: 2, h: 3, title: 'Humidity' },
  { id: 8, type: 'ph-level', x: 6, y: 3, w: 2, h: 3, title: 'pH Level' },
  { id: 9, type: 'light', x: 6, y: 6, w: 2, h: 3, title: 'Light Intensity' },
  { id: 10, type: 'quick-stats', x: 8, y: 4, w: 3, h: 3, title: 'Quick Stats' }
];

export const availableWidgets = [
  { type: 'title', title: 'Title Section', defaultSize: { w: 12, h: 2 }, description: 'Organizational title for grouping widgets' },
  { type: 'weather', title: 'Weather Forecast', defaultSize: { w: 4, h: 6 }, description: 'Current weather and forecast' },
  { type: 'soil-moisture', title: 'Soil Moisture', defaultSize: { w: 2, h: 3 }, description: 'Real-time soil moisture levels' },
  { type: 'temperature', title: 'Temperature', defaultSize: { w: 2, h: 3 }, description: 'Air and soil temperature' },
  { type: 'nutrients', title: 'Soil Nutrients', defaultSize: { w: 4, h: 6 }, description: 'NPK nutrient levels' },
  { type: 'alerts', title: 'System Alerts', defaultSize: { w: 6, h: 2 }, description: 'System notifications and warnings' },
  { type: 'crop-status', title: 'Crop Status', defaultSize: { w: 12, h: 4 }, description: 'Current crop health and growth stage' },
  { type: 'humidity', title: 'Humidity', defaultSize: { w: 2, h: 3 }, description: 'Relative humidity levels' },
  { type: 'ph-level', title: 'pH Level', defaultSize: { w: 2, h: 3 }, description: 'Soil pH measurements' },
  { type: 'light', title: 'Light Intensity', defaultSize: { w: 3, h: 2 }, description: 'Light exposure levels' },
  { type: 'quick-stats', title: 'Quick Stats', defaultSize: { w: 3, h: 2 }, description: 'Overview statistics' }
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