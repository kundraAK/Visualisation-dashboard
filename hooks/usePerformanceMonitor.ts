'use client';

import { useState, useEffect, useRef } from 'react';
import { PerformanceMetrics } from '@/lib/types';
import { PerformanceMonitor } from '@/lib/performanceUtils';

export function usePerformanceMonitor(enabled: boolean = true) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    memoryUsage: 0,
    renderTime: 0,
    dataProcessingTime: 0,
    frameCount: 0,
    lastFrameTime: 0,
  });
  
  const monitorRef = useRef<PerformanceMonitor>(new PerformanceMonitor());
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!enabled) return;

    const updateMetrics = () => {
      const newMetrics = monitorRef.current.update();
      setMetrics(newMetrics);
      animationFrameRef.current = requestAnimationFrame(updateMetrics);
    };

    animationFrameRef.current = requestAnimationFrame(updateMetrics);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enabled]);

  return { metrics, monitor: monitorRef.current };
}

