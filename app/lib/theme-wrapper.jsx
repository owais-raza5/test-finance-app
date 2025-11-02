'use client';

import { ThemeProvider } from 'styled-components';

import { theme } from '../../theme';
import StyledComponentsRegistry from './styledComponentRegistry';

export function ThemeWrapper({ children }) {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </StyledComponentsRegistry>
  );
}
