// src/app/theme.tsx
import type { ReactNode } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';

// 🎨 Define your theme colors and tokens
const theme = {
  colors: {
    background: '#f9fafb',
    surface: '#ffffff',
    primary: '#2563eb',      // Tailwind blue-600
    primaryHover: '#1d4ed8',
    text: '#111827',
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    error: '#dc2626',
  },
  spacing: (factor: number) => `${0.25 * factor}rem`, // 1 = 4px
  radius: '0.75rem', // 12px
  font: {
    family: `'Inter', system-ui, sans-serif`,
    size: {
      base: '16px',
      sm: '14px',
      lg: '18px',
      xl: '24px',
    },
  },
};

// 🌍 Global styles (applied everywhere)
const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
    margin: 0;
    padding: 0;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.font.family};
    font-size: ${({ theme }) => theme.font.size.base};
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }
`;

// 🧱 ThemeWrapper component
export function ThemeWrapper({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      {children}
    </ThemeProvider>
  );
}
