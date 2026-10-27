<template>
  <div class="page">
    <h1>{{ prefs.t.welcome }}</h1>
    <p class="desc">{{ prefs.t.welcomeDesc }}</p>

    <div class="status-cards">
      <div class="card">
        <div class="label">{{ prefs.t.currentTheme }}</div>
        <div class="value">{{ prefs.isDark ? prefs.t.dark : prefs.t.light }}</div>
      </div>
      <div class="card">
        <div class="label">{{ prefs.t.currentSidebar }}</div>
        <div class="value">{{ prefs.sidebarCollapsed ? prefs.t.collapsed : prefs.t.expanded }}</div>
      </div>
      <div class="card">
        <div class="label">{{ prefs.t.currentLang }}</div>
        <div class="value">{{ prefs.currentLanguageLabel }}</div>
      </div>
    </div>

    <p class="hint">
      Change any preference in the navbar or on the
      <RouterLink to="/settings">{{ prefs.t.settings }}</RouterLink>
      page, then refresh the browser – your choices will still be there
      (once you finish Parts A &amp; B).
    </p>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { usePreferencesStore } from '@/stores/preferences'

const prefs = usePreferencesStore()
</script>

<style scoped>
.page h1 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.desc {
  color: var(--text-muted);
  margin-bottom: 1.75rem;
  max-width: 520px;
}

.status-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.card {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.1rem 1.25rem;
}

.card .label {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 0.25rem;
}

.card .value {
  font-weight: 700;
  font-size: 1.15rem;
}

.hint {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.hint a {
  color: var(--primary);
  font-weight: 600;
}
</style>
