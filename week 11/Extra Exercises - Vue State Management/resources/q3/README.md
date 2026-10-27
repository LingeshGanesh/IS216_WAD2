# MiniPrefs – Persistent App Preferences (Student Resources)

This is the **starter codebase** for **[IS216] Extra Exercises – Vue State Management - Q3**.

## Setup

```bash
cd resources/q3
pnpm install
pnpm dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## What you need to implement

| Part | Feature | File(s) to edit |
|------|---------|-----------------|
| **A** | Preferences store (Composition API) | `src/stores/preferences.js` |
| **B** | Persistence with localStorage | `src/stores/preferences.js` |
| **C** | Global theme + collapsible sidebar | `src/App.vue`, `src/components/NavBar.vue`, `src/components/Sidebar.vue` |
| **D** | Language switcher + Settings page | `src/components/NavBar.vue`, `src/views/SettingsView.vue` |
| **E** (optional) | Cleaner persistence (composable / plugin) | `src/stores/preferences.js` (and optionally a new composable) |

Look for comments that start with `TODO` or `PART A / B / C / D` – those mark the places where you should write your own code.

## Files that are already complete

- `src/main.js`
- `src/router/index.js`
- `src/views/HomeView.vue` (reads from the store; no changes required)

## Tips

1. Implement the store (Part A + B) first – everything else depends on it.
2. After finishing Part B, change a preference and hard-refresh the browser. The value should still be there and you should see a `miniprefs` key in DevTools → Application → Local Storage.
3. Keep the translation map and the CSS variables as they are unless the exercise asks you to extend them.
