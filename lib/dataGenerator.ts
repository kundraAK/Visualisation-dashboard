import { DataPoint } from './types';

export function generateDataPoint(
  timestamp: number,
  category: string = 'default'
): DataPoint {
  const baseValue = 50 + Math.sin(timestamp / 10000) * 30;
  const noise = (Math.random() - 0.5) * 10;
  const trend = timestamp / 100000;
  
  return {
    timestamp,
    value: Math.max(0, Math.min(100, baseValue + noise + trend)),
    category,
    metadata: {
      source: 'simulated',
      quality: Math.random() > 0.1 ? 'good' : 'warning',
    },
  };
}

export function generateInitialDataset(count: number = 1000): DataPoint[] {
  const now = Date.now();
  const data: DataPoint[] = [];
  const categories = ['temperature', 'pressure', 'humidity', 'voltage'];
  
  for (let i = 0; i < count; i++) {
    const timestamp = now - (count - i) * 100;
    const category = categories[i % categories.length];
    data.push(generateDataPoint(timestamp, category));
  }
  
  return data;
}

export function generateNewDataPoint(lastTimestamp: number): DataPoint {
  const categories = ['temperature', 'pressure', 'humidity', 'voltage'];
  const category = categories[Math.floor(Math.random() * categories.length)];
  return generateDataPoint(lastTimestamp + 100, category);
}

export function aggregateData(
  data: DataPoint[],
  periodMs: number
): DataPoint[] {
  if (data.length === 0) return [];
  
  const aggregated: DataPoint[] = [];
  const buckets = new Map<number, DataPoint[]>();
  
  data.forEach((point) => {
    const bucketTime = Math.floor(point.timestamp / periodMs) * periodMs;
    if (!buckets.has(bucketTime)) {
      buckets.set(bucketTime, []);
    }
    buckets.get(bucketTime)!.push(point);
  });
  
  buckets.forEach((points, bucketTime) => {
    const avgValue =
      points.reduce((sum, p) => sum + p.value, 0) / points.length;
    aggregated.push({
      timestamp: bucketTime,
      value: avgValue,
      category: points[0].category,
      metadata: { count: points.length },
    });
  });
  
  return aggregated.sort((a, b) => a.timestamp - b.timestamp);
}

