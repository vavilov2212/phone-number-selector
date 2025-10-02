'use client';

import { createTheme, Input } from '@mantine/core';

import classNames from './style.module.css';

export const inputTheme = createTheme({
  components: {
    Input: Input.extend({
      defaultProps: {
        size: "md",
      },
      classNames,
    }),
  },
});
