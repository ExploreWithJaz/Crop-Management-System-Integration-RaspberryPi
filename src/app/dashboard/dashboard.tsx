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

// Add react-grid-layout
import GridLayout, { Layout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isEditMode, setIsEditMode] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>([
    { id: 1, type: 'weather', x: 0, y: 0, w: 4, h: 5, title: 'Weather Forecast' },
    { id: 2, type: 'soil-moisture', x: 4, y: 0, w: 2, h: 3, title: 'Soil Moisture' },
    { id: 3, type: 'temperature', x: 6, y: 0, w: 2, h: 3, title: 'Temperature' },
    { id: 4, type: 'nutrients', x: 8, y: 0, w: 4, h: 3, title: 'Soil Nutrients' },
    { id: 5, type: 'alerts', x: 0, y: 8, w: 6, h: 3, title: 'System Alerts' },
    { id: 6, type: 'crop-status', x: 0, y: 11, w: 12, h: 3, title: 'Crop Status' },
    { id: 7, type: 'humidity', x: 4, y: 4, w: 2, h: 3, title: 'Humidity' },
    { id: 8, type: 'ph-level', x: 6, y: 4, w: 2, h: 3, title: 'pH Level' },
    { id: 9, type: 'light', x: 6, y: 8, w: 3, h: 3, title: 'Light Intensity' },
    { id: 10, type: 'quick-stats', x: 9, y: 8, w: 3, h: 3, title: 'Quick Stats' }
  ]);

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

  // Map widgets to react-grid-layout layout
  const layout: Layout[] = widgets.map(widget => ({
    i: widget.id.toString(),
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    static: !isEditMode
  }));

  // When layout changes (drag or resize), update widget positions
  const onLayoutChange = (newLayout: Layout[]) => {
    setWidgets(widgets =>
      widgets.map(widget => {
        const l = newLayout.find(item => item.i === widget.id.toString());
        return l
          ? { ...widget, x: l.x, y: l.y, w: l.w, h: l.h }
          : widget;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-full mx-auto">
        <Header 
          currentTime={currentTime}
          weatherData={weatherData}
          isEditMode={isEditMode}
          onToggleEditMode={handleToggleEditMode}
        />

        {/* Widget Grid with react-grid-layout */}
        <GridLayout
          className="layout"
          layout={layout}
          cols={12}
          rowHeight={60}  // Increase from 40 to 60
          width={1400}
          isDraggable={isEditMode}
          isResizable={isEditMode}
          onLayoutChange={onLayoutChange}
          margin={[8, 8]}  // Reduce margin from [16, 16] to [8, 8]
          containerPadding={[0, 0]}
          useCSSTransforms={true}
        >
          {widgets.map(widget => (
            <div key={widget.id.toString()}>
              {renderWidget(widget)}
            </div>
          ))}
        </GridLayout>

        <Footer 
          currentTime={currentTime}
          widgetCount={widgets.length}
        />
      </div>
    </div>
  );
}