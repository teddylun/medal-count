'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CountryWithTotal, SORT_TYPE, SortType } from '@/types/medal';
import { MedalService } from '@/services/medalService';
import { addTotalMedals, getTop10Countries } from '@/utils/medalSorting';
import Flag from '../Flag/Flag';
import styles from './MedalTable.module.scss';
import { GeneralError } from '../GeneralError/GeneralError';
import cx from 'classnames';
import { Loading } from '../Loading/Loading';

export default function MedalTable() {
  const [countries, setCountries] = useState<CountryWithTotal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allCountries, setAllCountries] = useState<CountryWithTotal[]>([]);
  const [dataFetched, setDataFetched] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();

  const sortParam = searchParams.get('sort') as SortType;
  const currentSort: SortType =
    sortParam && Object.values(SORT_TYPE).includes(sortParam)
      ? sortParam
      : SORT_TYPE.GOLD;

  const fetchMedals = useCallback(async () => {
    if (dataFetched) return; // Prevent re-fetching

    try {
      setLoading(true);
      setError(null);
      const response = await MedalService.fetchMedals();
      const countriesWithTotal = addTotalMedals(response.medals);
      setAllCountries(countriesWithTotal);
      setDataFetched(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An error occurred while fetching data'
      );
    } finally {
      setLoading(false);
    }
  }, [dataFetched]);

  useEffect(() => {
    fetchMedals();
  }, [fetchMedals]);

  useEffect(() => {
    if (allCountries.length > 0) {
      const top10 = getTop10Countries(allCountries, currentSort);
      setCountries(top10);
    }
  }, [allCountries, currentSort]);

  const handleSort = (newSort: SortType) => {
    const params = new URLSearchParams(searchParams);
    if (newSort === 'gold') {
      params.delete('sort');
    } else {
      params.set('sort', newSort);
    }
    router.push(`?${params.toString()}`);
  };

  const onRetryClicked = () => {
    setDataFetched(false);
    fetchMedals();
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <GeneralError onRetryClicked={onRetryClicked} error={error} />;
  }

  return (
    <div className={styles.medalTable}>
      <h1 className={styles.title}>MEDAL COUNT</h1>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.headerRow}>
              <th className={cx(styles.headerCell, styles.rankHeader)}></th>
              <th className={cx(styles.headerCell, styles.countryHeader)}></th>
              <th
                className={cx(styles.headerCell, styles.medalHeader, {
                  [styles.active]: currentSort === 'gold',
                })}
                onClick={() => handleSort('gold')}
              >
                <div
                  className={cx(styles.medalCircle, styles.gold)}
                  title='Gold'
                ></div>
              </th>
              <th
                className={cx(styles.headerCell, styles.medalHeader, {
                  [styles.active]: currentSort === 'silver',
                })}
                onClick={() => handleSort('silver')}
              >
                <div
                  className={cx(styles.medalCircle, styles.silver)}
                  title='Silver'
                ></div>
              </th>
              <th
                className={cx(styles.headerCell, styles.medalHeader, {
                  [styles.active]: currentSort === 'bronze',
                })}
                onClick={() => handleSort('bronze')}
              >
                <div
                  className={cx(styles.medalCircle, styles.bronze)}
                  title='Bronze'
                ></div>
              </th>
              <th
                className={cx(styles.headerCell, styles.totalHeader, {
                  [styles.active]: currentSort === 'total',
                })}
                onClick={() => handleSort('total')}
              >
                TOTAL
              </th>
            </tr>
          </thead>
          <tbody>
            {countries.map((country, index) => (
              <tr key={country.code} className={styles.tableRow}>
                <td className={cx(styles.tableCell, styles.rankCell)}>
                  {index + 1}
                </td>
                <td className={cx(styles.tableCell, styles.countryCell)}>
                  <div className={styles.countryRow}>
                    <Flag countryCode={country.code} />
                    <span className={styles.countryCode}>{country.code}</span>
                  </div>
                </td>
                <td className={cx(styles.tableCell, styles.medalCell)}>
                  {country.gold}
                </td>
                <td className={cx(styles.tableCell, styles.medalCell)}>
                  {country.silver}
                </td>
                <td className={cx(styles.tableCell, styles.medalCell)}>
                  {country.bronze}
                </td>
                <td className={cx(styles.tableCell, styles.totalCell)}>
                  {country.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
