import React from 'react';
import TitleWidget from '@/components/widgets/TitleWidget';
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
import { Widget, SensorData, WeatherData, CropStatus, Alert } from '@/types/dashboard';

interface WidgetRendererProps {
  widget: Widget;
  isEditMode: boolean;
  onRemove: (id: number) => void;
  onTitleChange?: (id: number, newTitle: string) => void;
  sensorData: SensorData;
  weatherData: WeatherData;
  cropStatus: CropStatus[];
  alerts: Alert[];
}

const WidgetRenderer: React.FC<WidgetRendererProps> = ({
  widget,
  isEditMode,
  onRemove,
  onTitleChange,
  sensorData,
  weatherData,
  cropStatus,
  alerts
}) => {
  const commonProps = {
    widget,
    isEditMode,
    onRemove
  };

  switch (widget.type) {
    case 'title':
      return <TitleWidget {...commonProps} onTitleChange={onTitleChange} />;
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

export default WidgetRenderer;