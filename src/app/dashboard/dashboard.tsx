'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WeatherWidget from '@/components/widgets/WeatherWidget';
import SoilMoistureWidget from '@/components/widgets/SoilMoistureWidget';
import TemperatureWidget from '@/components/widgets/TemperatureWidget';
import NutrientsWidget from '@/components/widgets/NutrientsWidget';
import AlertsWidget from '@/components/widgets/AlertsWidget';
import CropStatusWidget from '@/components/widgets/CropStatusWidget';
import HumidityWidget from '@/components/widgets/HumidityWidget';
import PHLevelWidget from '@/components/widgets/PHLevelWidget';
import LightWidget from '@/components/widgets/LightWidget';
import QuickStatsWidget from '@/components/widgets/QuickStatsWidget';
import { 
  SensorData, 
  WeatherData, 
  CropStatus, 
  Alert, 
  Widget 
} from '@/types/dashboard';


import { Responsive, WidthProvider, Layout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function Dashboard() {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('lg');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isEditMode, setIsEditMode] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>([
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
  ]);

  // Define responsive layouts for different breakpoints
  const layouts = {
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
      { i: '5', x: 0, y: 10, w: 4, h: 3 }, // Alerts
      { i: '9', x: 0, y: 13, w: 4, h: 3 }, // Light
      { i: '6', x: 4, y: 16, w: 8, h: 4 }, // Crop Status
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
  };

  // Mock data - replace with your Raspberry Pi data
  const sensorData: SensorData = {
    soilMoisture: 68,
    soilTemp: 22.5,
    airTemp: 26.3,
    humidity: 72,
    lightIntensity: 85,
    ph: 6.8,
    nitrogen: 45,
    phosphorus: 32,
    potassium: 58
  };

  const weatherData: WeatherData = {
    current: {
      temp: 26,
      condition: 'Partly Cloudy',
      humidity: 75,
      windSpeed: 12,
      pressure: 1013
    },
    forecast: [
      { day: 'Today', high: 28, low: 18, condition: 'sunny', rain: 0 },
      { day: 'Tomorrow', high: 30, low: 20, condition: 'cloudy', rain: 20 },
      { day: 'Wed', high: 25, low: 16, condition: 'rainy', rain: 85 },
      { day: 'Thu', high: 27, low: 19, condition: 'sunny', rain: 10 }
    ]
  };

  const cropStatus: CropStatus[] = [
    { crop: 'Tomatoes', stage: 'Flowering', health: 'Good', days: 45 },
    { crop: 'Lettuce', stage: 'Mature', health: 'Excellent', days: 28 },
    { crop: 'Carrots', stage: 'Growing', health: 'Good', days: 62 },
    { crop: 'Peppers', stage: 'Fruiting', health: 'Fair', days: 38 }
  ];

  const alerts: Alert[] = [
    { type: 'warning', message: 'Soil moisture low in Zone B', time: '2 hours ago' },
    { type: 'info', message: 'Optimal growing conditions detected', time: '4 hours ago' }
  ];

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

  const renderWidget = (widget: Widget) => {
    const commonProps = {
      widget,
      isEditMode,
      onRemove: handleRemoveWidget
    };

    switch (widget.type) {
      case 'weather':
        return <WeatherWidget {...commonProps} weatherData={weatherData} />;
      case 'soil-moisture':
        return <SoilMoistureWidget {...commonProps} sensorData={sensorData} />;
      case 'temperature':
        return <TemperatureWidget {...commonProps} sensorData={sensorData} />;
      case 'nutrients':
        return <NutrientsWidget {...commonProps} sensorData={sensorData} />;
      case 'alerts':
        return <AlertsWidget {...commonProps} alerts={alerts} />;
      case 'crop-status':
        return <CropStatusWidget {...commonProps} cropStatus={cropStatus} />;
      case 'humidity':
        return <HumidityWidget {...commonProps} sensorData={sensorData} />;
      case 'ph-level':
        return <PHLevelWidget {...commonProps} sensorData={sensorData} />;
      case 'light':
        return <LightWidget {...commonProps} sensorData={sensorData} />;
      case 'quick-stats':
        return <QuickStatsWidget {...commonProps} />;
      default:
        return null;
    }
  };

  const layout: Layout[] = widgets.map(widget => ({
    i: widget.id.toString(),
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    static: !isEditMode
  }));

  const onLayoutChange = (layout: Layout[], layouts: { [key: string]: Layout[] }) => {
    // Update widgets state when layout changes
    const updatedWidgets = widgets.map(widget => {
      const layoutItem = layout.find(item => item.i === widget.id.toString());
      return layoutItem
        ? { ...widget, x: layoutItem.x, y: layoutItem.y, w: layoutItem.w, h: layoutItem.h }
        : widget;
    });
    setWidgets(updatedWidgets);
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-2 sm:p-4">
    <div className="max-w-7xl mx-auto">
      <Header 
        currentTime={currentTime}
        weatherData={weatherData}
        isEditMode={isEditMode}
        onToggleEditMode={handleToggleEditMode}
      />
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        Dashboard - Current Breakpoint: {currentBreakpoint}
      </h1>
      
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1024, md: 768, sm: 640, xs: 480 }}
        cols={{ lg: 12, md: 12, sm: 6, xs: 4 }}
        rowHeight={60}
        isDraggable={isEditMode}
        isResizable={isEditMode}
        onLayoutChange={onLayoutChange}
        onBreakpointChange={(breakpoint) => setCurrentBreakpoint(breakpoint)}
        margin={[8, 8]}
        containerPadding={[0, 0]}
        useCSSTransforms={true}
        compactType="vertical"
      >
        {widgets.map(widget => (
          <div key={widget.id.toString()}>
            {renderWidget(widget)}
          </div>
        ))}
      </ResponsiveGridLayout>

        <Footer 
          currentTime={currentTime}
          widgetCount={widgets.length}
        />
      </div>
    </div>
  );
}