'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CountryWithTotal, SORT_TYPE, SortType } from '@/types/medal';
import { fetchMedals } from '@/services/medalService';
import { addTotalMedals, getTop10Countries } from '@/utils/medalSorting';
import Flag from '../Flag/Flag';
import styles from './MedalTable.module.scss';
import { GeneralError } from '../GeneralError/GeneralError';
import cx from 'classnames';
import { Loading } from '../Loading/Loading';

interface HeaderConfig {
  key: string;
  sortType?: SortType;
  className: string;
  content?: React.ReactNode;
  title?: string;
}

export default function MedalTable() {
  const [countries, setCountries] = useState<CountryWithTotal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allCountries, setAllCountries] = useState<CountryWithTotal[]>([]);
  const [dataFetched, setDataFetched] = useState(false);

  const headerConfig: HeaderConfig[] = [
    {
      key: 'rank',
      className: cx(styles.headerCell, styles.rankHeader),
    },
    {
      key: 'country',
      className: cx(styles.headerCell, styles.countryHeader),
    },
    {
      key: 'gold',
      sortType: SORT_TYPE.GOLD,
      className: styles.medalHeader,
      content: (
        <div className={cx(styles.medalCircle, styles.gold)} title='Gold'></div>
      ),
      title: 'Gold',
    },
    {
      key: 'silver',
      sortType: SORT_TYPE.SILVER,
      className: styles.medalHeader,
      content: (
        <div
          className={cx(styles.medalCircle, styles.silver)}
          title='Silver'
        ></div>
      ),
      title: 'Silver',
    },
    {
      key: 'bronze',
      sortType: SORT_TYPE.BRONZE,
      className: styles.medalHeader,
      content: (
        <div
          className={cx(styles.medalCircle, styles.bronze)}
          title='Bronze'
        ></div>
      ),
      title: 'Bronze',
    },
    {
      key: 'total',
      sortType: SORT_TYPE.TOTAL,
      className: styles.totalHeader,
      content: 'TOTAL',
      title: 'Total',
    },
  ];

  const searchParams = useSearchParams();
  const router = useRouter();

  const sortParam = searchParams.get('sort') as SortType;
  const currentSort: SortType =
    sortParam && Object.values(SORT_TYPE).includes(sortParam)
      ? sortParam
      : SORT_TYPE.GOLD;

  const fetchMedalsData = useCallback(async () => {
    if (dataFetched) return;

    try {
      setLoading(true);
      setError(null);
      const response = await fetchMedals();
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
    fetchMedalsData();
  }, [fetchMedalsData]);

  useEffect(() => {
    if (allCountries.length > 0) {
      const top10 = getTop10Countries(allCountries, currentSort);
      setCountries(top10);
    }
  }, [allCountries, currentSort]);

  const handleSort = (newSort?: SortType) => {
    if (!newSort) return;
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
    fetchMedalsData();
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
              {headerConfig.map(
                ({ key, className, sortType, title, content }) => (
                  <th
                    key={key}
                    className={cx(styles.headerCell, className, {
                      [styles.active]: sortType && currentSort === sortType,
                    })}
                    onClick={sortType ? () => handleSort(sortType) : undefined}
                    title={title}
                  >
                    {content}
                  </th>
                )
              )}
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
