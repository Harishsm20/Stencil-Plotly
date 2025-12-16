export interface LargeDataResponse {
  x: number[];
  y: number[];
}

export async function fetchLargePlotData(): Promise<LargeDataResponse> {
  const response = await fetch('http://localhost:3001/api/large-data');

  if (!response.ok) {
    throw new Error('Failed to fetch plot data');
  }

  return response.json();
}
