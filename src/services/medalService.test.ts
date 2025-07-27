import { fetchMedals } from './medalService';

global.fetch = jest.fn();

describe('medalService', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  describe('fetchMedals', () => {
    it('should fetch medals successfully', async () => {
      const mockData = [
        { code: 'USA', gold: 5, silver: 3, bronze: 2 },
        { code: 'CHN', gold: 4, silver: 4, bronze: 3 },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await fetchMedals();

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/medals');
      expect(result).toEqual({ medals: mockData });
    });

    it('should throw error when fetch fails', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      await expect(fetchMedals()).rejects.toThrow(
        'Failed to fetch medal data: HTTP error! status: 404'
      );
    });

    it('should handle network errors', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetchMedals()).rejects.toThrow(
        'Failed to fetch medal data: Network error'
      );
    });
  });
});
