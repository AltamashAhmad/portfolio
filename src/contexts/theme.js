import { createContext, useContext } from 'react';

// Kept apart from ThemeProvider so React fast refresh works on the provider file.
export const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
