export interface WidgetCategory {
  id: string;
  title: string;
  description: string;
  widgets: string[];
}

export const widgetCategories: WidgetCategory[] = [
  {
    id: 'organization',
    title: 'Organization',
    description: 'Title widgets for organizing dashboard sections',
    widgets: ['title']
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    description: 'Real-time sensor data and environmental monitoring',
    widgets: ['soil-moisture', 'temperature', 'humidity', 'ph-level', 'light', 'nutrients']
  },
  {
    id: 'status',
    title: 'Status',
    description: 'Current status and health of crops',
    widgets: ['crop-status', 'quick-stats', 'alerts']
  },
  {
    id: 'weather',
    title: 'Weather',
    description: 'Weather conditions and forecasts',
    widgets: ['weather']
  }
];

export const getWidgetsByCategory = (categoryId: string) => {
  const category = widgetCategories.find(cat => cat.id === categoryId);
  return category ? category.widgets : [];
};

export const getCategoryForWidget = (widgetType: string) => {
  return widgetCategories.find(cat => cat.widgets.includes(widgetType));
};