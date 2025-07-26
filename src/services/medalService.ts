import { MedalResponse } from '@/types/medal';

export class MedalService {
  private static readonly API_URL = 'http://localhost:3001/medals';

  static async fetchMedals(): Promise<MedalResponse> {
    try {
      const response = await fetch(this.API_URL);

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
}
