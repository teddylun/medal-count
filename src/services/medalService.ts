import { MedalResponse } from '@/types/medal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/medals';

export async function fetchMedals(): Promise<MedalResponse> {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { medals: data };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch medal data: ${error.message}`);
    }
    throw new Error('Failed to fetch medal data: Unknown error');
  }
}
