import { useState, useEffect } from 'react';
import { SensorData } from '@/types/dashboard';

export const useSensorData = () => {
  const [sensorData, setSensorData] = useState<SensorData>({
    soilMoisture: 68,
    soilTemp: 22.5,
    airTemp: 26.3,
    humidity: 72,
    lightIntensity: 85,
    ph: 6.8,
    nitrogen: 45,
    phosphorus: 32,
    potassium: 58
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSensorData = async () => {
    try {
      setLoading(true);
      // Replace this URL with your Raspberry Pi API endpoint
      const response = await fetch('/api/sensors');
      if (!response.ok) {
        throw new Error('Failed to fetch sensor data');
      }
      const data = await response.json();
      setSensorData(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch data immediately
    fetchSensorData();
    
    // Set up polling every 30 seconds
    const interval = setInterval(fetchSensorData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return { sensorData, loading, error, refetch: fetchSensorData };
};

// ============================================

// api/sensors.ts (API route for Next.js)
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Replace this with actual Raspberry Pi communication
    // Example using HTTP request to Pi
    const piResponse = await fetch('http://YOUR_RASPBERRY_PI_IP:8000/sensors');
    const sensorData = await piResponse.json();
    
    res.status(200).json(sensorData);
  } catch (error) {
    console.error('Error fetching sensor data:', error);
    res.status(500).json({ message: 'Failed to fetch sensor data' });
  }
}
