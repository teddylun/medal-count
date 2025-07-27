import {
  addTotalMedals,
  sortCountries,
  getTop10Countries,
} from './medalSorting';
import { MedalData, CountryWithTotal } from '@/types/medal';

describe('medalSorting', () => {
  const mockMedalData: MedalData[] = [
    { code: 'USA', gold: 10, silver: 8, bronze: 7 },
    { code: 'CHN', gold: 9, silver: 7, bronze: 6 },
    { code: 'GBR', gold: 8, silver: 6, bronze: 5 },
    { code: 'GER', gold: 7, silver: 5, bronze: 4 },
    { code: 'FRA', gold: 6, silver: 4, bronze: 3 },
    { code: 'JPN', gold: 5, silver: 3, bronze: 2 },
    { code: 'AUS', gold: 4, silver: 2, bronze: 1 },
    { code: 'ITA', gold: 3, silver: 1, bronze: 0 },
    { code: 'NED', gold: 2, silver: 0, bronze: 0 },
    { code: 'CAN', gold: 1, silver: 0, bronze: 0 },
    { code: 'ESP', gold: 0, silver: 2, bronze: 1 },
    { code: 'SWE', gold: 0, silver: 1, bronze: 2 },
  ];

  describe('addTotalMedals', () => {
    it('should add total medals to each country', () => {
      const result = addTotalMedals(mockMedalData.slice(0, 3));

      expect(result).toHaveLength(3);
      expect(result[0]).toEqual({
        code: 'USA',
        gold: 10,
        silver: 8,
        bronze: 7,
        total: 25,
      });
      expect(result[1]).toEqual({
        code: 'CHN',
        gold: 9,
        silver: 7,
        bronze: 6,
        total: 22,
      });
      expect(result[2]).toEqual({
        code: 'GBR',
        gold: 8,
        silver: 6,
        bronze: 5,
        total: 19,
      });
    });

    it('should handle countries with zero medals', () => {
      const dataWithZeros: MedalData[] = [
        { code: 'ZER', gold: 0, silver: 0, bronze: 0 },
      ];

      const result = addTotalMedals(dataWithZeros);

      expect(result[0]).toEqual({
        code: 'ZER',
        gold: 0,
        silver: 0,
        bronze: 0,
        total: 0,
      });
    });

    it('should handle empty array', () => {
      const result = addTotalMedals([]);
      expect(result).toEqual([]);
    });
  });

  describe('sortCountries', () => {
    let countriesWithTotal: CountryWithTotal[];

    beforeEach(() => {
      countriesWithTotal = addTotalMedals(mockMedalData);
    });

    describe('sorting by gold', () => {
      it('should sort countries by gold medals in descending order', () => {
        const result = sortCountries(countriesWithTotal, 'gold');

        expect(result[0].code).toBe('USA');
        expect(result[1].code).toBe('CHN');
        expect(result[2].code).toBe('GBR');
        expect(result[3].code).toBe('GER');
      });

      it('should break ties by silver medals when gold is equal', () => {
        const tieData: MedalData[] = [
          { code: 'A', gold: 5, silver: 8, bronze: 2 },
          { code: 'B', gold: 5, silver: 6, bronze: 4 },
          { code: 'C', gold: 5, silver: 10, bronze: 1 },
        ];
        const countries = addTotalMedals(tieData);
        const result = sortCountries(countries, 'gold');

        expect(result[0].code).toBe('C');
        expect(result[1].code).toBe('A');
        expect(result[2].code).toBe('B');
      });
    });

    describe('sorting by silver', () => {
      it('should sort countries by silver medals in descending order', () => {
        const result = sortCountries(countriesWithTotal, 'silver');

        expect(result[0].code).toBe('USA');
        expect(result[1].code).toBe('CHN');
        expect(result[2].code).toBe('GBR');
      });

      it('should break ties by gold medals when silver is equal', () => {
        const tieData: MedalData[] = [
          { code: 'A', gold: 3, silver: 5, bronze: 2 },
          { code: 'B', gold: 7, silver: 5, bronze: 1 },
          { code: 'C', gold: 5, silver: 5, bronze: 3 },
        ];
        const countries = addTotalMedals(tieData);
        const result = sortCountries(countries, 'silver');

        expect(result[0].code).toBe('B');
        expect(result[1].code).toBe('C');
        expect(result[2].code).toBe('A');
      });
    });

    describe('sorting by bronze', () => {
      it('should sort countries by bronze medals in descending order', () => {
        const result = sortCountries(countriesWithTotal, 'bronze');

        expect(result[0].code).toBe('USA');
        expect(result[1].code).toBe('CHN');
        expect(result[2].code).toBe('GBR');
      });

      it('should break ties by gold medals when bronze is equal', () => {
        const tieData: MedalData[] = [
          { code: 'A', gold: 3, silver: 2, bronze: 4 },
          { code: 'B', gold: 8, silver: 1, bronze: 4 },
          { code: 'C', gold: 5, silver: 3, bronze: 4 },
        ];
        const countries = addTotalMedals(tieData);
        const result = sortCountries(countries, 'bronze');

        expect(result[0].code).toBe('B');
        expect(result[1].code).toBe('C');
        expect(result[2].code).toBe('A');
      });
    });

    describe('sorting by total', () => {
      it('should sort countries by total medals in descending order', () => {
        const result = sortCountries(countriesWithTotal, 'total');

        expect(result[0].code).toBe('USA');
        expect(result[1].code).toBe('CHN');
        expect(result[2].code).toBe('GBR');
      });

      it('should break ties by gold medals when total is equal', () => {
        const tieData: MedalData[] = [
          { code: 'A', gold: 2, silver: 3, bronze: 5 },
          { code: 'B', gold: 5, silver: 3, bronze: 2 },
          { code: 'C', gold: 3, silver: 4, bronze: 3 },
        ];
        const countries = addTotalMedals(tieData);
        const result = sortCountries(countries, 'total');

        expect(result[0].code).toBe('B');
        expect(result[1].code).toBe('C');
        expect(result[2].code).toBe('A');
      });
    });
  });

  describe('getTop10Countries', () => {
    let countriesWithTotal: CountryWithTotal[];

    beforeEach(() => {
      countriesWithTotal = addTotalMedals(mockMedalData);
    });

    it('should return top 10 countries sorted by gold', () => {
      const result = getTop10Countries(countriesWithTotal, 'gold');

      expect(result).toHaveLength(10);
      expect(result[0].code).toBe('USA');
      expect(result[1].code).toBe('CHN');
      expect(result[9].code).toBe('CAN');
    });

    it('should return top 10 countries sorted by silver', () => {
      const result = getTop10Countries(countriesWithTotal, 'silver');

      expect(result).toHaveLength(10);
      expect(result[0].code).toBe('USA');
      expect(result[1].code).toBe('CHN');
    });

    it('should return top 10 countries sorted by bronze', () => {
      const result = getTop10Countries(countriesWithTotal, 'bronze');

      expect(result).toHaveLength(10);
      expect(result[0].code).toBe('USA');
      expect(result[1].code).toBe('CHN');
    });

    it('should return top 10 countries sorted by total', () => {
      const result = getTop10Countries(countriesWithTotal, 'total');

      expect(result).toHaveLength(10);
      expect(result[0].code).toBe('USA');
      expect(result[1].code).toBe('CHN');
    });

    it('should return all countries if less than 10 available', () => {
      const smallData = mockMedalData.slice(0, 5);
      const countries = addTotalMedals(smallData);
      const result = getTop10Countries(countries, 'gold');

      expect(result).toHaveLength(5);
    });

    it('should return exactly 10 countries when more than 10 available', () => {
      expect(countriesWithTotal.length).toBeGreaterThan(10);
      const result = getTop10Countries(countriesWithTotal, 'gold');

      expect(result).toHaveLength(10);
    });

    it('should not mutate the original array', () => {
      const original = [...countriesWithTotal];
      getTop10Countries(countriesWithTotal, 'gold');

      expect(countriesWithTotal).toEqual(original);
    });
  });

  describe('edge cases', () => {
    it('should handle countries with identical medal counts', () => {
      const identicalData: MedalData[] = [
        { code: 'A', gold: 5, silver: 3, bronze: 2 },
        { code: 'B', gold: 5, silver: 3, bronze: 2 },
        { code: 'C', gold: 5, silver: 3, bronze: 2 },
      ];
      const countries = addTotalMedals(identicalData);
      const result = sortCountries(countries, 'gold');

      expect(result).toHaveLength(3);
      expect(result.map((c) => c.code)).toEqual(['A', 'B', 'C']);
    });

    it('should handle single country', () => {
      const singleData: MedalData[] = [
        { code: 'SOLO', gold: 1, silver: 2, bronze: 3 },
      ];
      const countries = addTotalMedals(singleData);
      const result = getTop10Countries(countries, 'total');

      expect(result).toHaveLength(1);
      expect(result[0].code).toBe('SOLO');
      expect(result[0].total).toBe(6);
    });
  });
});
