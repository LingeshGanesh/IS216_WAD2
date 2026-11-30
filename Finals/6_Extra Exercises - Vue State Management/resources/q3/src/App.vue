<template>
  <div class="app-layout" :class="{ 'sidebar-collapsed': prefs.sidebarCollapsed }">
    <Sidebar />
    <div class="main-area">
      <NavBar />
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { usePreferencesStore } from '@/stores/preferences'
import NavBar from '@/components/NavBar.vue'
import Sidebar from '@/components/Sidebar.vue'

const prefs = usePreferencesStore()

// ---------------------------------------------------------------------------
// PART C – Feature 3: Global theme application
// ---------------------------------------------------------------------------
//
// TODO:
//   1. Write a small function that adds the CSS class "dark" to
//      document.documentElement when isDark is true, and removes it
//      when isDark is false.
//
//   2. This function will be called onMounted (so the theme is correct on first load)
//      and also watch prefs.isDark so it updates whenever the user toggles the theme.
//
// ---------------------------------------------------------------------------

function applyTheme(isDark) {
  // TODO: Implement theme application here
}

// Apply on first load and whenever the theme changes
onMounted(() => applyTheme(prefs.isDark))
watch(() => prefs.isDark, applyTheme)
</script>

<style>
/* ===== CSS variables – light (default) ===== */
:root {
  --bg: #f5f7fa;
  --bg-elevated: #ffffff;
  --text: #1a202c;
  --text-muted: #718096;
  --border: #e2e8f0;
  --primary: #2b6cb0;
  --primary-hover: #2c5282;
  --sidebar-bg: #1a365d;
  --sidebar-text: #bee3f8;
  --sidebar-width: 220px;
  --sidebar-collapsed-width: 64px;
}

/* ===== Dark theme overrides ===== */
html.dark {
  --bg: #1a202c;
  --bg-elevated: #2d3748;
  --text: #f7fafc;
  --text-muted: #a0aec0;
  --border: #4a5568;
  --primary: #63b3ed;
  --primary-hover: #90cdf4;
  --sidebar-bg: #0d1b2a;
  --sidebar-text: #a0aec0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  transition: background 0.2s, color 0.2s;
}

.app-layout {
  display: flex;
  min-height: 100vh;
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin-left: var(--sidebar-width);
  transition: margin-left 0.25s ease;
}

.app-layout.sidebar-collapsed .main-area {
  margin-left: var(--sidebar-collapsed-width);
}

.content {
  flex: 1;
  padding: 1.75rem 1.5rem;
  max-width: 900px;
}
</style>
