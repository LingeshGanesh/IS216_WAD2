import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// ---------------------------------------------------------------------------
// Constants (you may keep or adjust these)
// ---------------------------------------------------------------------------
const STORAGE_KEY = 'miniprefs'

const DEFAULTS = {
  theme: 'light',            // 'light' | 'dark'
  sidebarCollapsed: false,
  language: 'en'             // 'en' | 'zh' | 'ms'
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

// ---------------------------------------------------------------------------
// PART B: Persistence (1/2)
// ---------------------------------------------------------------------------
//
// TODO (Part B – Feature 2 – Persistence):
//   1. On store creation, try to load a previously saved object from
//      localStorage under the key STORAGE_KEY. If found and valid,
//      use those values as the initial state instead of DEFAULTS.
//      Always wrap JSON.parse in try/catch so corrupted data does not crash the app.
//
// ---------------------------------------------------------------------------

function loadFromStorage() {
  /* TODO */
}

function saveToStorage(state) {
  /* TODO */
}

// ---------------------------------------------------------------------------
// PART A: Preferences store
// ---------------------------------------------------------------------------
//
// TODO (Part A – Feature 1):
//   1. Create the actions:
//        - setTheme(theme)
//        - toggleTheme()
//        - setSidebarCollapsed(collapsed)
//        - toggleSidebar()
//        - setLanguage(lang)
//        - resetToDefaults()
//
// ---------------------------------------------------------------------------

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
    /* TODO */
  }
  
  function toggleTheme() {
    /* TODO */
  }

  function setSidebarCollapsed(value) {
    /* TODO */
  }

  function toggleSidebar() {
    /* TODO */
  }

  function setLanguage(lang) {
    /* TODO */
  }

  function resetToDefaults() {
    /* TODO: Restore DEFAULTS and clear localStorage */
  }

  // ---------------------------------------------------------------------------
  // PART B: Persistence (2/2)
  // ---------------------------------------------------------------------------
  //
  // TODO (Part B – Feature 2 – Persistence):
  //
  //   2. Whenever any of the three state values change, write the current
  //      preferences object back to localStorage (key = STORAGE_KEY).
  //      A convenient way is to use a watch() inside the store.
  //
  // ---------------------------------------------------------------------------

  watch(
    [theme, sidebarCollapsed, language],
    () => {
      saveToStorage({
        /* TODO: Save to localStorage */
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
