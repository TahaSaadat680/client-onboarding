"use client";
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeCtx = createContext({ dark: true, toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('sk-theme');
    if (saved !== null) setDark(saved === 'dark');
  }, []);

  const toggle = () => {
    setDark(d => {
      const next = !d;
      localStorage.setItem('sk-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <ThemeCtx.Provider value={{ dark, toggle }}>
      <div data-theme={dark ? 'dark' : 'light'}>
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}
