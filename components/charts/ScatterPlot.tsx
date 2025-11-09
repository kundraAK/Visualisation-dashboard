'use client';

import React, { useRef, useEffect, useMemo, memo } from 'react';
import { DataPoint } from '@/lib/types';
import { clearCanvas, drawGrid, drawAxes, scaleValue } from '@/lib/canvasUtils';
import type { CanvasConfig } from '@/lib/canvasUtils';

interface ScatterPlotProps {
  data: DataPoint[];
  width?: number;
  height?: number;
  color?: string;
}

const ScatterPlot = memo(function ScatterPlot({
  data,
  width = 800,
  height = 400,
  color = '#f59e0b',
}: ScatterPlotProps) {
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

  const renderChart = useMemo(() => {
    return (ctx: CanvasRenderingContext2D, chartData: DataPoint[]) => {
      if (chartData.length === 0) return;

      clearCanvas(ctx, width, height);
      drawGrid(ctx, config, 10, 10);

      const xMin = Math.min(...chartData.map((d) => d.timestamp));
      const xMax = Math.max(...chartData.map((d) => d.timestamp));
      const yMin = Math.min(...chartData.map((d) => d.value));
      const yMax = Math.max(...chartData.map((d) => d.value));

      drawAxes(ctx, config, xMin, xMax, yMin, yMax);

      ctx.fillStyle = color;
      chartData.forEach((point) => {
        const x = scaleValue(
          point.timestamp,
          xMin,
          xMax,
          width - config.padding.left - config.padding.right,
          config.padding.left
        );
        const y = scaleValue(
          point.value,
          yMin,
          yMax,
          height - config.padding.top - config.padding.bottom,
          config.padding.top
        );

        ctx.beginPath();
        ctx.arc(x, height - y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    };
  }, [width, height, color, config]);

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

export default ScatterPlot;

