'use client';

import React, { memo } from 'react';
import { PerformanceMetrics } from '@/lib/types';

interface PerformanceMonitorProps {
  metrics: PerformanceMetrics;
}

const PerformanceMonitor = memo(function PerformanceMonitor({
  metrics,
}: PerformanceMonitorProps) {
  const fpsColor =
    metrics.fps >= 55 ? 'text-green-600' : metrics.fps >= 30 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="performance-monitor bg-white p-4 rounded-lg shadow border">
      <h3 className="text-lg font-semibold mb-3">Performance Metrics</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-gray-600">FPS</div>
          <div className={`text-2xl font-bold ${fpsColor}`}>
            {metrics.fps.toFixed(1)}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Memory</div>
          <div className="text-2xl font-bold text-blue-600">
            {metrics.memoryUsage.toFixed(1)} MB
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Render Time</div>
          <div className="text-xl font-semibold text-purple-600">
            {metrics.renderTime.toFixed(2)} ms
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Data Points</div>
          <div className="text-xl font-semibold text-gray-700">
            {metrics.frameCount}
          </div>
        </div>
      </div>
    </div>
  );
});

export default PerformanceMonitor;

