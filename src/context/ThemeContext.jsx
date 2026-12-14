/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo
} from 'react'

const STORAGE_KEY = 'portfolio-theme'

export const ThemeContext = createContext(null)

// Read the saved preference from localStorage (default: dark)
const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light') return false
    if (saved === 'dark') return true
  } catch {
    // storage unavailable (private mode) - fall back to default
  }
  return true
}

export function ThemeProvider({ children }) {
  // useState + useEffect + localStorage (persistent dark / light mode)
  const [darkMode, setIsDark] = useState(getInitialDarkMode)

  useEffect(() => {
    const mode = darkMode ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', mode)
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // ignore
    }
  }, [darkMode])

  const toggleTheme = useCallback(() => setIsDark((previous) => !previous), [])
  const setDarkMode = useCallback(() => setIsDark(true), [])
  const setLightMode = useCallback(() => setIsDark(false), [])

  const contextValue = useMemo(
    () => ({ darkMode, toggleTheme, setDarkMode, setLightMode }),
    [darkMode, toggleTheme, setDarkMode, setLightMode]
  )

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return context
}