import { Widget } from '@/types/dashboard';

export const getResponsiveLayouts = (widgets: Widget[], isEditMode: boolean) => ({
  lg: widgets.map(widget => ({
    i: widget.id.toString(),
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    static: !isEditMode
  })),
  md: [
    { i: '1', x: 0, y: 0, w: 6, h: 6 }, // Weather
    { i: '2', x: 6, y: 0, w: 3, h: 3 }, // Soil Moisture
    { i: '3', x: 9, y: 0, w: 3, h: 3 }, // Temperature
    { i: '7', x: 6, y: 3, w: 3, h: 3 }, // Humidity
    { i: '8', x: 9, y: 3, w: 3, h: 3 }, // pH Level
    { i: '4', x: 0, y: 6, w: 6, h: 4 }, // Nutrients
    { i: '10', x: 6, y: 6, w: 6, h: 4 }, // Quick Stats
    { i: '5', x: 0, y: 10, w: 12, h: 3 }, // Alerts
    { i: '9', x: 0, y: 13, w: 6, h: 3 }, // Light
    { i: '6', x: 0, y: 16, w: 12, h: 4 }, // Crop Status
  ],
  sm: [
    { i: '1', x: 0, y: 0, w: 6, h: 6 }, // Weather
    { i: '2', x: 0, y: 6, w: 3, h: 3 }, // Soil Moisture
    { i: '3', x: 3, y: 6, w: 3, h: 3 }, // Temperature
    { i: '7', x: 0, y: 9, w: 3, h: 3 }, // Humidity
    { i: '8', x: 3, y: 9, w: 3, h: 3 }, // pH Level
    { i: '4', x: 0, y: 12, w: 6, h: 4 }, // Nutrients
    { i: '10', x: 0, y: 16, w: 6, h: 3 }, // Quick Stats
    { i: '9', x: 0, y: 19, w: 6, h: 3 }, // Light
    { i: '5', x: 0, y: 22, w: 6, h: 3 }, // Alerts
    { i: '6', x: 0, y: 25, w: 6, h: 4 }, // Crop Status
  ],
  xs: [
    { i: '1', x: 0, y: 0, w: 4, h: 6 }, // Weather
    { i: '2', x: 0, y: 6, w: 2, h: 3 }, // Soil Moisture
    { i: '3', x: 2, y: 6, w: 2, h: 3 }, // Temperature
    { i: '7', x: 0, y: 9, w: 2, h: 3 }, // Humidity
    { i: '8', x: 2, y: 9, w: 2, h: 3 }, // pH Level
    { i: '4', x: 0, y: 12, w: 4, h: 4 }, // Nutrients
    { i: '10', x: 0, y: 16, w: 4, h: 3 }, // Quick Stats
    { i: '9', x: 0, y: 19, w: 4, h: 3 }, // Light
    { i: '5', x: 0, y: 22, w: 4, h: 3 }, // Alerts
    { i: '6', x: 0, y: 25, w: 4, h: 4 }, // Crop Status
  ]
});

export const gridConfig = {
  breakpoints: { lg: 1024, md: 768, sm: 640, xs: 480 },
  cols: { lg: 12, md: 12, sm: 6, xs: 4 },
  rowHeight: 60,
  margin: [8, 8] as [number, number],
  containerPadding: [0, 0] as [number, number]
};