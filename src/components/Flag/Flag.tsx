import React from 'react';
import styles from './Flag.module.scss';

interface FlagProps {
  countryCode: string;
}

const Flag: React.FC<FlagProps> = ({ countryCode }) => {
  // Country codes in alphabetical order to determine sprite position
  const countries = [
    'AUT',
    'BLR',
    'CAN',
    'CHN',
    'FRA',
    'GER',
    'ITA',
    'NED',
    'NOR',
    'RUS',
    'SUI',
    'SWE',
    'USA',
  ];

  const index = countries.indexOf(countryCode);
  const spritePosition = index >= 0 ? index * -17 : 0; // 17px height per flag

  return (
    <div
      className={styles.flag}
      style={{
        backgroundPosition: `0 ${spritePosition}px`,
      }}
      title={countryCode}
    />
  );
};

export default Flag;
