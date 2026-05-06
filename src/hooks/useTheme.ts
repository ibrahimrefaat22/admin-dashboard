// ============================================
// THEME HOOK - FIXED
// ============================================

import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useAppDispatch';
import { toggleTheme, setTheme, selectTheme } from '../store/slices/uiSlice';
import type { Theme } from '../types';

interface UseThemeReturn {
  theme: Theme;
  isDark: boolean;
  toggle: () => void;
  setLightTheme: () => void;
  setDarkTheme: () => void;
}

function useTheme(): UseThemeReturn {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const isDark = theme === 'dark';

  // FIXED: كل الـ side effects هنا بس
  // مش في الـ reducer ومش في App.tsx
  useEffect(() => {
    // Apply theme attribute
    document.documentElement.setAttribute('data-theme', theme);

    // Update localStorage
    localStorage.setItem('dashboard_theme', theme);

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        isDark ? '#0f172a' : '#ffffff'
      );
    }
  }, [theme, isDark]);

  // FIXED: System theme preference - مرة واحدة عند الـ mount بس
  useEffect(() => {
    const stored = localStorage.getItem('dashboard_theme');
    if (!stored) {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      dispatch(setTheme(prefersDark ? 'dark' : 'light'));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = useCallback((): void => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const setLightTheme = useCallback((): void => {
    dispatch(setTheme('light'));
  }, [dispatch]);

  const setDarkTheme = useCallback((): void => {
    dispatch(setTheme('dark'));
  }, [dispatch]);

  return {
    theme,
    isDark,
    toggle,
    setLightTheme,
    setDarkTheme,
  };
}

export default useTheme;