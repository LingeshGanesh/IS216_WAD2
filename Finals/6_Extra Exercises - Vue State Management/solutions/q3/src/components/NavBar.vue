<template>
  <header class="navbar">
    <div class="navbar-inner">
      <button class="icon-btn" @click="prefs.toggleSidebar()" :title="'Toggle sidebar'">
        ☰
      </button>

      <span class="brand">{{ prefs.t.brand }}</span>

      <div class="spacer"></div>

      <!-- Theme toggle -->
      <button class="icon-btn theme-btn" @click="prefs.toggleTheme()" :title="prefs.isDark ? 'Switch to light' : 'Switch to dark'">
        {{ prefs.isDark ? '☀️' : '🌙' }}
      </button>

      <!-- Language selector -->
      <select
        class="lang-select"
        :value="prefs.language"
        @change="prefs.setLanguage($event.target.value)"
      >
        <option value="en">English</option>
        <option value="zh">中文</option>
        <option value="ms">Bahasa</option>
      </select>
    </div>
  </header>
</template>

<script setup>
import { usePreferencesStore } from '@/stores/preferences'

const prefs = usePreferencesStore()
</script>

<style scoped>
.navbar {
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
}

.navbar-inner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 1.25rem;
}

.brand {
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--primary);
}

.spacer {
  flex: 1;
}

.icon-btn {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 6px;
  width: 36px;
  height: 36px;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text);
  transition: background 0.15s, border-color 0.15s;
}

.icon-btn:hover {
  background: var(--border);
}

.lang-select {
  padding: 0.35rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--bg-elevated);
  color: var(--text);
  font-size: 0.9rem;
  cursor: pointer;
}
</style>
