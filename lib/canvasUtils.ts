export interface CanvasConfig {
  width: number;
  height: number;
  padding: { top: number; right: number; bottom: number; left: number };
}

export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  ctx.clearRect(0, 0, width, height);
}

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  config: CanvasConfig,
  xTicks: number,
  yTicks: number
): void {
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 1;
  
  const { width, height, padding } = config;
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  
  // Vertical lines
  for (let i = 0; i <= xTicks; i++) {
    const x = padding.left + (chartWidth / xTicks) * i;
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, height - padding.bottom);
    ctx.stroke();
  }
  
  // Horizontal lines
  for (let i = 0; i <= yTicks; i++) {
    const y = padding.top + (chartHeight / yTicks) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
  }
}

export function drawAxes(
  ctx: CanvasRenderingContext2D,
  config: CanvasConfig,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number
): void {
  const { width, height, padding } = config;
  
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.font = '12px Arial';
  ctx.fillStyle = '#666';
  
  // X-axis
  ctx.beginPath();
  ctx.moveTo(padding.left, height - padding.bottom);
  ctx.lineTo(width - padding.right, height - padding.bottom);
  ctx.stroke();
  
  // Y-axis
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, height - padding.bottom);
  ctx.stroke();
  
  // X-axis labels
  const xTicks = 5;
  for (let i = 0; i <= xTicks; i++) {
    const x = padding.left + ((width - padding.left - padding.right) / xTicks) * i;
    const value = xMin + ((xMax - xMin) / xTicks) * i;
    const label = new Date(value).toLocaleTimeString();
    ctx.fillText(label, x - 30, height - padding.bottom + 20);
  }
  
  // Y-axis labels
  const yTicks = 5;
  for (let i = 0; i <= yTicks; i++) {
    const y = padding.top + ((height - padding.top - padding.bottom) / yTicks) * i;
    const value = yMax - ((yMax - yMin) / yTicks) * i;
    ctx.fillText(value.toFixed(1), padding.left - 40, y + 4);
  }
}

export function scaleValue(
  value: number,
  min: number,
  max: number,
  range: number,
  offset: number
): number {
  if (max === min) return offset + range / 2;
  return offset + ((value - min) / (max - min)) * range;
}

