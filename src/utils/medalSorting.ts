import { MedalData, CountryWithTotal, SortType } from '@/types/medal';

export function addTotalMedals(countries: MedalData[]): CountryWithTotal[] {
  return countries.map(country => ({
    ...country,
    total: country.gold + country.silver + country.bronze
  }));
}

export function sortCountries(countries: CountryWithTotal[], sortBy: SortType): CountryWithTotal[] {
  return [...countries].sort((a, b) => {
    // Primary sort by the specified medal type
    const primarySort = b[sortBy] - a[sortBy];
    if (primarySort !== 0) return primarySort;

    // Tie-breaking rules
    switch (sortBy) {
      case 'total':
        // When ranking by total medals, ties are broken by most gold
        return b.gold - a.gold;
      case 'gold':
        // When ranking by gold, ties are broken by most silver
        return b.silver - a.silver;
      case 'silver':
        // When ranking by silver, ties are broken by most gold
        return b.gold - a.gold;
      case 'bronze':
        // When ranking by bronze, ties are broken by most gold
        return b.gold - a.gold;
      default:
        return 0;
    }
  });
}

export function getTop10Countries(countries: CountryWithTotal[], sortBy: SortType): CountryWithTotal[] {
  const sorted = sortCountries(countries, sortBy);
  return sorted.slice(0, 10);
}