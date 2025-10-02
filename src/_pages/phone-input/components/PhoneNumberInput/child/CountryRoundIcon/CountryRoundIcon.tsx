import React from 'react';
import { Box } from '@mantine/core';
import Flag from 'react-world-flags';
import BlankFlag from './static/blank_flag.svg';

const CountryRoundIcon = ({
  countryCode,
  w,
  h,
}: {
  countryCode: string;
  w: number;
  h: number;
}) => {
  return (
    <Box
      w={w}
      h={h}
      component={'span'}
      bdrs={'50%'}
      style={{
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Flag code={countryCode} width={w * 2} height={h} fallback={<BlankFlag />}/>
    </Box>
  );
};

export default CountryRoundIcon;
