'use client';

import React, { useRef, useEffect, useMemo, memo } from 'react';
import { DataPoint } from '@/lib/types';
import { clearCanvas, scaleValue } from '@/lib/canvasUtils';
import type { CanvasConfig } from '@/lib/canvasUtils';

interface HeatmapProps {
  data: DataPoint[];
  width?: number;
  height?: number;
}

const Heatmap = memo(function Heatmap({
  data,
  width = 800,
  height = 400,
}: HeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  const config: CanvasConfig = useMemo(
    () => ({
      width,
      height,
      padding: { top: 20, right: 20, bottom: 40, left: 60 },
    }),
    [width, height]
  );

  const getColor = (value: number, min: number, max: number): string => {
    const normalized = (value - min) / (max - min);
    const hue = (1 - normalized) * 240; // Blue to red
    return `hsl(${hue}, 100%, 50%)`;
  };

  const renderChart = useMemo(() => {
    return (ctx: CanvasRenderingContext2D, chartData: DataPoint[]) => {
      if (chartData.length === 0) return;

      clearCanvas(ctx, width, height);

      const xMin = Math.min(...chartData.map((d) => d.timestamp));
      const xMax = Math.max(...chartData.map((d) => d.timestamp));
      const yMin = Math.min(...chartData.map((d) => d.value));
      const yMax = Math.max(...chartData.map((d) => d.value));

      const cellWidth =
        (width - config.padding.left - config.padding.right) / 50;
      const cellHeight =
        (height - config.padding.top - config.padding.bottom) / 30;

      // Create a grid and aggregate data
      const grid: number[][] = Array(30)
        .fill(0)
        .map(() => Array(50).fill(0));
      const counts: number[][] = Array(30)
        .fill(0)
        .map(() => Array(50).fill(0));

      chartData.forEach((point) => {
        const x = Math.floor(
          ((point.timestamp - xMin) / (xMax - xMin)) * 50
        );
        const y = Math.floor(((point.value - yMin) / (yMax - yMin)) * 30);

        if (x >= 0 && x < 50 && y >= 0 && y < 30) {
          grid[y][x] += point.value;
          counts[y][x]++;
        }
      });

      // Draw heatmap
      grid.forEach((row, y) => {
        row.forEach((sum, x) => {
          if (counts[y][x] > 0) {
            const avgValue = sum / counts[y][x];
            const color = getColor(avgValue, yMin, yMax);

            ctx.fillStyle = color;
            ctx.fillRect(
              config.padding.left + x * cellWidth,
              config.padding.top + y * cellHeight,
              cellWidth,
              cellHeight
            );
          }
        });
      });
    };
  }, [width, height, config]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      renderChart(ctx, data);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [data, renderChart]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ display: 'block', maxWidth: '100%' }}
    />
  );
});

export default Heatmap;

