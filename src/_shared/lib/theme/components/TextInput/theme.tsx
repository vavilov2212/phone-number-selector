'use client';

import { createTheme, TextInput } from '@mantine/core';

import classNames from './style.module.css';

export const textInputTheme = createTheme({
  components: {
    TextInput: TextInput.extend({
      classNames,
    }),
  },
});
