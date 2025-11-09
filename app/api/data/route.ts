import { NextResponse } from 'next/server';
import { generateInitialDataset, generateNewDataPoint } from '@/lib/dataGenerator';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const count = parseInt(searchParams.get('count') || '1000', 10);
  const stream = searchParams.get('stream') === 'true';

  if (stream) {
    // For streaming, return a single new data point
    const dataPoint = generateNewDataPoint(Date.now());
    return NextResponse.json(dataPoint);
  }

  // Return initial dataset
  const data = generateInitialDataset(count);
  return NextResponse.json(data);
}

