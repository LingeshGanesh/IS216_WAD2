<template>
  <div class="page">
    <h1>{{ prefs.t.settings }}</h1>

    <!-- ================================================================
         PART D – Feature 5 & 6: Language switcher + Settings page
         ================================================================
         TODO:
           1. Wire each group of buttons so that clicking a button
              calls the corresponding store action:
                - Theme buttons  → prefs.setTheme('light' | 'dark')
                - Sidebar buttons → prefs.setSidebarCollapsed(true | false)
                - Language buttons → prefs.setLanguage('en' | 'zh' | 'ms')

           2. Highlight the currently active option with the "active" class
              (compare against prefs.theme, prefs.sidebarCollapsed, prefs.language).
         ================================================================ -->

    <!-- Theme -->
    <section class="setting-block">
      <h2>{{ prefs.t.theme }}</h2>
      <div class="options">
        <!-- TODO: add @click and :class="{ active: ... }" -->
        <button class="option-btn">
          ☀️ {{ prefs.t.light }}
        </button>
        <button class="option-btn">
          🌙 {{ prefs.t.dark }}
        </button>
      </div>
    </section>

    <!-- Sidebar -->
    <section class="setting-block">
      <h2>{{ prefs.t.sidebar }}</h2>
      <div class="options">
        <!-- TODO: add @click and :class="{ active: ... }" -->
        <button class="option-btn">
          {{ prefs.t.expanded }}
        </button>
        <button class="option-btn">
          {{ prefs.t.collapsed }}
        </button>
      </div>
    </section>

    <!-- Language -->
    <section class="setting-block">
      <h2>{{ prefs.t.language }}</h2>
      <div class="options">
        <!-- TODO: add @click and :class="{ active: ... }" -->
        <button class="option-btn">English</button>
        <button class="option-btn">中文</button>
        <button class="option-btn">Bahasa Melayu</button>
      </div>
    </section>

    <!-- Reset -->
    <section class="setting-block">
      <button class="reset-btn" @click="handleReset">
        {{ prefs.t.reset }}
      </button>
      <p v-if="resetMsg" class="reset-msg">{{ resetMsg }}</p>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const prefs = usePreferencesStore()
const resetMsg = ref('')

function handleReset() {
  prefs.resetToDefaults()
  resetMsg.value = prefs.t.resetConfirm
  setTimeout(() => { resetMsg.value = '' }, 2500)
}
</script>

<style scoped>
.page h1 {
  color: var(--primary);
  margin-bottom: 1.5rem;
}

.setting-block {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.25rem 1.4rem;
  margin-bottom: 1.25rem;
}

.setting-block h2 {
  font-size: 1rem;
  margin-bottom: 0.85rem;
  color: var(--text);
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.option-btn {
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.15s, border-color 0.15s;
}

.option-btn:hover {
  border-color: var(--primary);
}

.option-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.reset-btn {
  padding: 0.6rem 1.25rem;
  background: #e53e3e;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.95rem;
}

.reset-btn:hover {
  background: #c53030;
}

.reset-msg {
  margin-top: 0.75rem;
  color: #38a169;
  font-weight: 500;
}
</style>
