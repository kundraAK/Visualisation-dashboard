'use client';

import { useEffect, useRef, useCallback } from 'react';
import { DataPoint } from '@/lib/types';
import { generateNewDataPoint } from '@/lib/dataGenerator';

interface UseDataStreamOptions {
  intervalMs?: number;
  maxPoints?: number;
  enabled?: boolean;
  onNewDataPoint?: (point: DataPoint) => void;
}

export function useDataStream(
  currentData: DataPoint[],
  options: UseDataStreamOptions = {}
) {
  const { intervalMs = 100, maxPoints = 10000, enabled = true, onNewDataPoint } = options;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastTimestampRef = useRef<number>(
    currentData.length > 0
      ? currentData[currentData.length - 1].timestamp
      : Date.now()
  );

  const addDataPoint = useCallback(() => {
    if (onNewDataPoint) {
      const newPoint = generateNewDataPoint(lastTimestampRef.current);
      lastTimestampRef.current = newPoint.timestamp;
      onNewDataPoint(newPoint);
    }
  }, [onNewDataPoint]);

  useEffect(() => {
    // Update last timestamp when data changes
    if (currentData.length > 0) {
      lastTimestampRef.current = currentData[currentData.length - 1].timestamp;
    }
  }, [currentData]);

  useEffect(() => {
    if (!enabled || !onNewDataPoint) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(addDataPoint, intervalMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, intervalMs, addDataPoint, onNewDataPoint]);
}

