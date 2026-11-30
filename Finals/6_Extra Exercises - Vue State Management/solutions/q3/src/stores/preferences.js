import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// ---------------------------------------------------------------------------
// Constants (you may keep or adjust these)
// ---------------------------------------------------------------------------
const STORAGE_KEY = 'miniprefs'

const DEFAULTS = {
  theme: 'light',           // 'light' | 'dark'
  sidebarCollapsed: false,
  language: 'en'            // 'en' | 'zh' | 'ms'
}

const LANGUAGE_LABELS = {
  en: 'English',
  zh: '中文',
  ms: 'Bahasa Melayu'
}

/**
 * Simple translation map.
 * Components can use prefs.t.xxx to get the string for the current language.
 * You may extend this object if you want more UI text to be translated.
 */
export const translations = {
  en: {
    brand: 'MiniPrefs',
    home: 'Home',
    settings: 'Settings',
    theme: 'Theme',
    sidebar: 'Sidebar',
    language: 'Language',
    light: 'Light',
    dark: 'Dark',
    expanded: 'Expanded',
    collapsed: 'Collapsed',
    reset: 'Reset to defaults',
    resetConfirm: 'Preferences have been reset.',
    welcome: 'Welcome to MiniPrefs',
    welcomeDesc: 'Your theme, sidebar and language choices are saved automatically and restored after a refresh.',
    currentTheme: 'Current theme',
    currentSidebar: 'Sidebar state',
    currentLang: 'Current language'
  },
  zh: {
    brand: '迷你偏好',
    home: '首页',
    settings: '设置',
    theme: '主题',
    sidebar: '侧边栏',
    language: '语言',
    light: '浅色',
    dark: '深色',
    expanded: '展开',
    collapsed: '收起',
    reset: '恢复默认设置',
    resetConfirm: '偏好设置已重置。',
    welcome: '欢迎使用 MiniPrefs',
    welcomeDesc: '您的主题、侧边栏和语言选择会自动保存，刷新页面后仍然保留。',
    currentTheme: '当前主题',
    currentSidebar: '侧边栏状态',
    currentLang: '当前语言'
  },
  ms: {
    brand: 'MiniPrefs',
    home: 'Laman Utama',
    settings: 'Tetapan',
    theme: 'Tema',
    sidebar: 'Bar Sisi',
    language: 'Bahasa',
    light: 'Cerah',
    dark: 'Gelap',
    expanded: 'Dikembangkan',
    collapsed: 'Dikuncupkan',
    reset: 'Set semula ke lalai',
    resetConfirm: 'Pilihan telah ditetapkan semula.',
    welcome: 'Selamat datang ke MiniPrefs',
    welcomeDesc: 'Pilihan tema, bar sisi dan bahasa anda disimpan secara automatik dan dipulihkan selepas muat semula.',
    currentTheme: 'Tema semasa',
    currentSidebar: 'Keadaan bar sisi',
    currentLang: 'Bahasa semasa'
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULTS }
    const parsed = JSON.parse(raw)
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      sidebarCollapsed: Boolean(parsed.sidebarCollapsed),
      language: ['en', 'zh', 'ms'].includes(parsed.language) ? parsed.language : 'en'
    }
  } catch {
    return { ...DEFAULTS }
  }
}

function saveToStorage(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    theme: state.theme,
    sidebarCollapsed: state.sidebarCollapsed,
    language: state.language
  }))
}

/**
 * Preferences store (Pinia).
 * All changes are automatically persisted to localStorage.
 */
export const usePreferencesStore = defineStore('preferences', () => {
  // ---------- Initialise from localStorage ----------
  const saved = loadFromStorage()

  // ---------- State ----------
  const theme = ref(saved.theme)
  const sidebarCollapsed = ref(saved.sidebarCollapsed)
  const language = ref(saved.language)

  // ---------- Getters ----------
  const isDark = computed(() => theme.value === 'dark')
  const currentLanguageLabel = computed(() => LANGUAGE_LABELS[language.value] || language.value)
  const t = computed(() => translations[language.value] || translations.en)

  // ---------- Actions ----------
  function setTheme(value) {
    theme.value = value === 'dark' ? 'dark' : 'light'
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function setSidebarCollapsed(value) {
    sidebarCollapsed.value = Boolean(value)
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setLanguage(lang) {
    if (['en', 'zh', 'ms'].includes(lang)) {
      language.value = lang
    }
  }

  function resetToDefaults() {
    theme.value = DEFAULTS.theme
    sidebarCollapsed.value = DEFAULTS.sidebarCollapsed
    language.value = DEFAULTS.language
    localStorage.removeItem(STORAGE_KEY)
  }

  // ---------- Persistence watcher ----------
  // Any change to the three pieces of state is written to localStorage.
  watch(
    [theme, sidebarCollapsed, language],
    () => {
      saveToStorage({
        theme: theme.value,
        sidebarCollapsed: sidebarCollapsed.value,
        language: language.value
      })
    },
    { deep: true }
  )

  return {
    // state
    theme,
    sidebarCollapsed,
    language,
    // getters
    isDark,
    currentLanguageLabel,
    t,
    // actions
    setTheme,
    toggleTheme,
    setSidebarCollapsed,
    toggleSidebar,
    setLanguage,
    resetToDefaults
  }
})
