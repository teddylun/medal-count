'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CountryWithTotal, SORT_TYPE, SortType } from '@/types/medal';
import { MedalService } from '@/services/medalService';
import { addTotalMedals, getTop10Countries } from '@/utils/medalSorting';
import Flag from '../Flag/Flag';
import styles from './MedalTable.module.scss';
import { GeneralError } from '../GeneralError/GeneralError';
import classNames from 'classnames';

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

  // Only fetch data once on component mount
  useEffect(() => {
    fetchMedals();
  }, [fetchMedals]);

  // Handle sorting client side only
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
    return (
      <div className='flex justify-center items-center h-64'>Loading...</div>
    );
  }

  if (error) {
    return <GeneralError onRetryClicked={onRetryClicked} error={error} />;
  }

  return (
    <div className={styles.medalTable}>
      <h1 className='text-2xl font-bold text-left mb-8 text-gray-400'>
        MEDAL COUNT
      </h1>
      <div className='bg-white rounded-lg overflow-hidden'>
        <table className='w-full'>
          <thead>
            <tr>
              <th className='px-6 py-4 text-left font-semibold text-gray-900'></th>
              <th className='px-6 py-4 text-left font-semibold text-gray-900'></th>
              <th
                className={classNames(
                  'px-6 py-4 text-center font-semibold text-gray-900 cursor-pointer hover:bg-gray-100',
                  {
                    'border-t-4 border-gray-500': currentSort === 'gold',
                  }
                )}
                onClick={() => handleSort('gold')}
              >
                <div
                  className='w-6 h-6 rounded-full bg-yellow-400 mx-auto'
                  title='Gold'
                ></div>
              </th>
              <th
                className={classNames(
                  'px-6 py-4 text-center font-semibold text-gray-900 cursor-pointer hover:bg-gray-100',
                  {
                    'border-t-4 border-gray-500': currentSort === 'silver',
                  }
                )}
                onClick={() => handleSort('silver')}
              >
                <div
                  className='w-6 h-6 rounded-full bg-gray-400 mx-auto'
                  title='Silver'
                ></div>
              </th>
              <th
                className={classNames(
                  'px-6 py-4 text-center font-semibold text-gray-900 cursor-pointer hover:bg-gray-100',
                  {
                    'border-t-4 border-gray-500': currentSort === 'bronze',
                  }
                )}
                onClick={() => handleSort('bronze')}
              >
                <div
                  className='w-6 h-6 rounded-full bg-amber-800 mx-auto'
                  title='Bronze'
                ></div>
              </th>
              <th
                className={classNames(
                  'px-6 py-4 text-center font-semibold text-gray-900 cursor-pointer hover:bg-gray-100',
                  {
                    'border-t-4 border-gray-500': currentSort === 'total',
                  }
                )}
                onClick={() => handleSort('total')}
              >
                TOTAL
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-200'>
            {countries.map((country, index) => (
              <tr key={country.code} className='hover:bg-gray-50'>
                <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                  {index + 1}
                </td>
                <td className='px-6 py-4 text-sm text-gray-900'>
                  <div className='flex items-center'>
                    <div className='mr-3'>
                      <Flag countryCode={country.code} />
                    </div>
                    {country.code}
                  </div>
                </td>
                <td className='px-6 py-4 text-sm text-center text-gray-900'>
                  {country.gold}
                </td>
                <td className='px-6 py-4 text-sm text-center text-gray-900'>
                  {country.silver}
                </td>
                <td className='px-6 py-4 text-sm text-center text-gray-900'>
                  {country.bronze}
                </td>
                <td className='px-6 py-4 text-sm text-center font-semibold text-gray-900'>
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
