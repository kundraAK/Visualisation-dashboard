'use client';

import React, { memo, useMemo } from 'react';
import { useData } from '../providers/DataProvider';
import { AggregationPeriod } from '@/lib/types';

const AGGREGATION_PERIODS: AggregationPeriod[] = [
  { label: 'Raw Data', milliseconds: 0 },
  { label: '1 Minute', milliseconds: 60 * 1000 },
  { label: '5 Minutes', milliseconds: 5 * 60 * 1000 },
  { label: '1 Hour', milliseconds: 60 * 60 * 1000 },
];

const TimeRangeSelector = memo(function TimeRangeSelector() {
  const { timeRange, setTimeRange, aggregationPeriod, setAggregationPeriod, data } = useData();

  const timeBounds = useMemo(() => {
    if (data.length === 0) return { min: Date.now(), max: Date.now() };
    const timestamps = data.map((d) => d.timestamp);
    return {
      min: Math.min(...timestamps),
      max: Math.max(...timestamps),
    };
  }, [data]);

  const handleTimeRangeChange = (start: number, end: number) => {
    setTimeRange({ start, end });
  };

  const handleReset = () => {
    setTimeRange(null);
  };

  return (
    <div className="time-range-selector">
      <h3 className="text-lg font-semibold mb-4">Time Range & Aggregation</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Aggregation Period</label>
        <select
          value={aggregationPeriod || 0}
          onChange={(e) =>
            setAggregationPeriod(
              Number(e.target.value) === 0 ? null : Number(e.target.value)
            )
          }
          className="w-full p-2 border rounded"
        >
          {AGGREGATION_PERIODS.map((period) => (
            <option key={period.label} value={period.milliseconds}>
              {period.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Time Range</label>
        <div className="space-y-2">
          <input
            type="datetime-local"
            value={
              timeRange
                ? new Date(timeRange.start).toISOString().slice(0, 16)
                : new Date(timeBounds.min).toISOString().slice(0, 16)
            }
            onChange={(e) =>
              handleTimeRangeChange(
                new Date(e.target.value).getTime(),
                timeRange?.end || timeBounds.max
              )
            }
            className="w-full p-2 border rounded"
          />
          <input
            type="datetime-local"
            value={
              timeRange
                ? new Date(timeRange.end).toISOString().slice(0, 16)
                : new Date(timeBounds.max).toISOString().slice(0, 16)
            }
            onChange={(e) =>
              handleTimeRangeChange(
                timeRange?.start || timeBounds.min,
                new Date(e.target.value).getTime()
              )
            }
            className="w-full p-2 border rounded"
          />
        </div>
        {timeRange && (
          <button
            onClick={handleReset}
            className="mt-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
          >
            Reset Time Range
          </button>
        )}
      </div>
    </div>
  );
});

export default TimeRangeSelector;

