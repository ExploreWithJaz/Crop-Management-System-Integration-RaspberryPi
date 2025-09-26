import { SensorData, WeatherData, CropStatus, Alert } from '@/types/dashboard';

export const mockSensorData: SensorData = {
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

export const mockWeatherData: WeatherData = {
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

export const mockCropStatus: CropStatus[] = [
  { crop: 'Tomatoes', stage: 'Flowering', health: 'Good', days: 45 },
  { crop: 'Lettuce', stage: 'Mature', health: 'Excellent', days: 28 },
  { crop: 'Carrots', stage: 'Growing', health: 'Good', days: 62 },
  { crop: 'Peppers', stage: 'Fruiting', health: 'Fair', days: 38 }
];

export const mockAlerts: Alert[] = [
  { type: 'warning', message: 'Soil moisture low in Zone B', time: '2 hours ago' },
  { type: 'info', message: 'Optimal growing conditions detected', time: '4 hours ago' }
];