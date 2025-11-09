'use client';

import React, { useState, useMemo } from 'react';
import { useData } from './providers/DataProvider';
import { useDataStream } from '@/hooks/useDataStream';
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import ScatterPlot from './charts/ScatterPlot';
import Heatmap from './charts/Heatmap';
import FilterPanel from './controls/FilterPanel';
import TimeRangeSelector from './controls/TimeRangeSelector';
import DataTable from './ui/DataTable';
import PerformanceMonitor from './ui/PerformanceMonitor';

const CHART_TYPES = ['line', 'bar', 'scatter', 'heatmap'] as const;
type ChartType = typeof CHART_TYPES[number];

export default function Dashboard() {
  const { data, filteredData, setData } = useData();
  const { metrics } = usePerformanceMonitor(true);
  const [selectedChart, setSelectedChart] = useState<ChartType>('line');
  const [streamEnabled, setStreamEnabled] = useState(true);

  // Use data stream hook - update DataProvider when new data arrives
  useDataStream(data, {
    intervalMs: 100,
    maxPoints: 10000,
    enabled: streamEnabled,
    onNewDataPoint: (newPoint) => {
      setData((prev) => {
        const updated = [...prev, newPoint];
        // Keep only the last 10000 points to prevent memory issues
        if (updated.length > 10000) {
          return updated.slice(-10000);
        }
        return updated;
      });
    },
  });

  const chartComponent = useMemo(() => {
    const commonProps = {
      data: filteredData,
      width: typeof window !== 'undefined' ? Math.min(window.innerWidth - 100, 1200) : 800,
      height: 400,
    };

    switch (selectedChart) {
      case 'line':
        return <LineChart {...commonProps} color="#3b82f6" />;
      case 'bar':
        return <BarChart {...commonProps} color="#10b981" />;
      case 'scatter':
        return <ScatterPlot {...commonProps} color="#f59e0b" />;
      case 'heatmap':
        return <Heatmap {...commonProps} />;
      default:
        return <LineChart {...commonProps} />;
    }
  }, [selectedChart, filteredData]);

  return (
    <div className="dashboard-container">
      <header className="mb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">
          Performance Dashboard
        </h1>
        <p className="text-white/90">
          Real-time data visualization with 10,000+ data points at 60fps
        </p>
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-1">
            <PerformanceMonitor metrics={metrics} />
          </div>
          <div className="lg:col-span-3">
            <div className="bg-white p-4 rounded-lg shadow border mb-4">
              <div className="flex flex-wrap gap-2 mb-4">
                {CHART_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedChart(type)}
                    className={`px-4 py-2 rounded capitalize transition-colors ${
                      selectedChart === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setStreamEnabled(!streamEnabled)}
                  className={`px-4 py-2 rounded ${
                    streamEnabled
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {streamEnabled ? 'Pause Stream' : 'Resume Stream'}
                </button>
                <span className="text-sm text-gray-600">
                  Data Points: {filteredData.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <FilterPanel />
            <TimeRangeSelector />
          </div>
          <div className="lg:col-span-3">
            <div className="chart-container">
              <h2 className="text-xl font-semibold mb-4 capitalize">
                {selectedChart} Chart
              </h2>
              {chartComponent}
            </div>
            <DataTable />
          </div>
        </div>
      </div>
    </div>
  );
}

