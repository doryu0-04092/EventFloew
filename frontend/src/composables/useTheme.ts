import { ref, watchEffect } from 'vue'

const THEME_KEY = 'eventflow_theme'
type Theme = 'light' | 'dark'

const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const stored = localStorage.getItem(THEME_KEY) as Theme | null
const theme = ref<Theme>(stored ?? (preferredDark ? 'dark' : 'light'))

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem(THEME_KEY, theme.value)
})

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return { theme, toggleTheme }
}
