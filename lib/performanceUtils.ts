import { PerformanceMetrics } from './types';

export class PerformanceMonitor {
  private frameCount: number = 0;
  private lastFrameTime: number = performance.now();
  private fps: number = 60;
  private renderTimes: number[] = [];
  private readonly maxSamples = 60;

  update(): PerformanceMetrics {
    const now = performance.now();
    const deltaTime = now - this.lastFrameTime;
    
    this.frameCount++;
    
    if (deltaTime >= 1000) {
      this.fps = (this.frameCount * 1000) / deltaTime;
      this.frameCount = 0;
      this.lastFrameTime = now;
    }
    
    const memoryUsage = (performance as any).memory
      ? (performance as any).memory.usedJSHeapSize / 1048576
      : 0;
    
    const avgRenderTime =
      this.renderTimes.length > 0
        ? this.renderTimes.reduce((a, b) => a + b, 0) / this.renderTimes.length
        : 0;
    
    return {
      fps: Math.round(this.fps * 10) / 10,
      memoryUsage: Math.round(memoryUsage * 10) / 10,
      renderTime: Math.round(avgRenderTime * 100) / 100,
      dataProcessingTime: 0,
      frameCount: this.frameCount,
      lastFrameTime: this.lastFrameTime,
    };
  }

  recordRenderTime(time: number): void {
    this.renderTimes.push(time);
    if (this.renderTimes.length > this.maxSamples) {
      this.renderTimes.shift();
    }
  }

  reset(): void {
    this.frameCount = 0;
    this.lastFrameTime = performance.now();
    this.renderTimes = [];
  }
}

export function measurePerformance<T>(
  fn: () => T,
  monitor?: PerformanceMonitor
): T {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  const duration = end - start;
  
  if (monitor) {
    monitor.recordRenderTime(duration);
  }
  
  return result;
}

