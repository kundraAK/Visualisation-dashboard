'use client';

import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { DataPoint, FilterOptions, TimeRange } from '@/lib/types';
import { aggregateData } from '@/lib/dataGenerator';

interface DataContextType {
  data: DataPoint[];
  filteredData: DataPoint[];
  filters: FilterOptions;
  timeRange: TimeRange | null;
  aggregationPeriod: number | null;
  setData: React.Dispatch<React.SetStateAction<DataPoint[]>>;
  setFilters: (filters: FilterOptions) => void;
  setTimeRange: (range: TimeRange | null) => void;
  setAggregationPeriod: (period: number | null) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({
  children,
  initialData,
}: {
  children: ReactNode;
  initialData: DataPoint[];
}) {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    minValue: 0,
    maxValue: 100,
  });
  const [timeRange, setTimeRange] = useState<TimeRange | null>(null);
  const [aggregationPeriod, setAggregationPeriod] = useState<number | null>(null);

  const filteredData = useMemo(() => {
    let result = data;

    // Apply time range filter
    if (timeRange) {
      result = result.filter(
        (point) =>
          point.timestamp >= timeRange.start && point.timestamp <= timeRange.end
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      result = result.filter((point) =>
        filters.categories.includes(point.category)
      );
    }

    // Apply value range filter
    result = result.filter(
      (point) =>
        point.value >= filters.minValue && point.value <= filters.maxValue
    );

    // Apply aggregation if specified
    if (aggregationPeriod) {
      result = aggregateData(result, aggregationPeriod);
    }

    return result;
  }, [data, filters, timeRange, aggregationPeriod]);

  const value = useMemo(
    () => ({
      data,
      filteredData,
      filters,
      timeRange,
      aggregationPeriod,
      setData,
      setFilters,
      setTimeRange,
      setAggregationPeriod,
    }),
    [data, filteredData, filters, timeRange, aggregationPeriod]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

