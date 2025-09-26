export interface SensorData {
  soilMoisture: number;
  soilTemp: number;
  airTemp: number;
  humidity: number;
  lightIntensity: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface WeatherData {
  current: {
    temp: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    pressure: number;
  };
  forecast: {
    day: string;
    high: number;
    low: number;
    condition: 'sunny' | 'cloudy' | 'rainy';
    rain: number;
  }[];
}

export interface CropStatus {
  crop: string;
  stage: string;
  health: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  days: number;
}

export interface Alert {
  type: 'warning' | 'info' | 'error';
  message: string;
  time: string;
}

export interface Widget {
  id: number;
  type: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}