# MiniPrefs – Persistent App Preferences (Solution)

Complete working solution for **[IS216] Extra Exercises – Vue State Management - Q3**.

## Quick start

```bash
cd solutions/q3
pnpm install
pnpm dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## What is demonstrated

| Feature | Implementation |
|---------|----------------|
| **Pinia + Composition API** | `defineStore('preferences', () => { … })` with `ref` / `computed` |
| **Persistence** | `watch` on state → `localStorage.setItem('miniprefs', …)` + load on init |
| **Theme** | `isDark` getter + `document.documentElement.classList` toggle in `App.vue` |
| **Sidebar** | Reactive width via CSS variables + `sidebarCollapsed` flag |
| **Language** | Simple translation map + reactive `t` getter consumed by all components |
| **Settings page** | Full control of the three preferences + Reset to defaults |

## Key files

- `src/stores/preferences.js` – the heart of the exercise
- `src/App.vue` – applies the dark class and layout
- `src/components/NavBar.vue` / `Sidebar.vue` – consume the store
- `src/views/SettingsView.vue` – UI for changing & resetting preferences

## Test the persistence

1. Switch to dark mode, collapse the sidebar, change language to 中文.
2. Hard-refresh the browser (Ctrl/Cmd + Shift + R).
3. All three settings should still be active.
4. Open DevTools → Application → Local Storage → you should see the key `miniprefs`.
