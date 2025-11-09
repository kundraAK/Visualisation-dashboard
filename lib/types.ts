export interface DataPoint {
  timestamp: number;
  value: number;
  category: string;
  metadata?: Record<string, any>;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'scatter' | 'heatmap';
  dataKey: string;
  color: string;
  visible: boolean;
}

export interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  renderTime: number;
  dataProcessingTime: number;
  frameCount: number;
  lastFrameTime: number;
}

export interface TimeRange {
  start: number;
  end: number;
}

export interface FilterOptions {
  categories: string[];
  minValue: number;
  maxValue: number;
}

export interface AggregationPeriod {
  label: string;
  milliseconds: number;
}

