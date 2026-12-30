import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';
import { useColors } from '@/theme';
import type { ThemeColors } from '@/theme';

export type ThemeColor = 'light' | 'dark';

interface ThemeContextProps {
  currentTheme: ThemeColor;
  colors: ThemeColors;
  setLightTheme: () => void;
  setDarkTheme: () => void;
  setSystemTheme: () => void;
}

export const ThemeContext = createContext({} as ThemeContextProps);

export const ThemeContextProvider = ({ children }: PropsWithChildren) => {
  const colorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(colorScheme === 'dark');
  const [useSystemTheme, setUseSystemTheme] = useState(true);
  const baseColors = useColors(isDark);

  const setLightTheme = useCallback(() => {
    setIsDark(false);
    setUseSystemTheme(false);
  }, []);

  const setDarkTheme = useCallback(() => {
    setIsDark(true);
    setUseSystemTheme(false);
  }, []);

  const setSystemTheme = useCallback(() => {
    setUseSystemTheme(true);
  }, []);

  useEffect(() => {
    if (useSystemTheme) {
      setIsDark(colorScheme === 'dark');
    }
  }, [colorScheme, useSystemTheme]);

  const contextValue = useMemo<ThemeContextProps>(
    () => ({
      currentTheme: isDark ? 'dark' : 'light',
      colors: baseColors,
      setLightTheme,
      setDarkTheme,
      setSystemTheme,
    }),
    [isDark, baseColors, setLightTheme, setDarkTheme, setSystemTheme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
