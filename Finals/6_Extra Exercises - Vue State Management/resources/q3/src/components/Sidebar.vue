<template>
  <!--
    PART C – Feature 4: Sidebar that reacts to store state
    -------------------------------------------------------
    TODO:
      1. Bind the "collapsed" CSS class to prefs.sidebarCollapsed
         (e.g. :class="{ collapsed: prefs.sidebarCollapsed }")

      2. Show the full logo text only when the sidebar is NOT collapsed;
         show a short icon ("MP") when it is collapsed.

      3. Show the menu item labels only when the sidebar is NOT collapsed.

      4. Wire the collapse button at the bottom to prefs.toggleSidebar().
  -->
  <aside class="sidebar">
    <div class="sidebar-header">
      <!-- TODO: Conditionally show logo text or short icon -->
      <span class="logo">{{ prefs.t.brand }}</span>
    </div>

    <nav class="menu">
      <RouterLink to="/" class="menu-item" active-class="active">
        <span class="icon">🏠</span>
        <!-- TODO: Show label only when expanded -->
        <span class="label">{{ prefs.t.home }}</span>
      </RouterLink>

      <RouterLink to="/settings" class="menu-item" active-class="active">
        <span class="icon">⚙️</span>
        <!-- TODO: Show label only when expanded -->
        <span class="label">{{ prefs.t.settings }}</span>
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <!-- TODO: Call prefs.toggleSidebar() -->
      <button class="collapse-btn">
        «
      </button>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { usePreferencesStore } from '@/stores/preferences'

const prefs = usePreferencesStore()
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  display: flex;
  flex-direction: column;
  transition: width 0.25s ease;
  z-index: 20;
}

/* When the "collapsed" class is present the sidebar becomes narrow */
.sidebar.collapsed {
  width: var(--sidebar-collapsed-width);
}

.sidebar-header {
  padding: 1.1rem 1rem;
  font-weight: 700;
  font-size: 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  white-space: nowrap;
  overflow: hidden;
}

.logo-icon {
  display: block;
  text-align: center;
  font-size: 0.95rem;
}

.menu {
  flex: 1;
  padding: 0.75rem 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-radius: 6px;
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: 0.95rem;
  transition: background 0.15s;
  white-space: nowrap;
  overflow: hidden;
}

.menu-item:hover,
.menu-item.active {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.icon {
  font-size: 1.15rem;
  flex-shrink: 0;
  width: 1.5rem;
  text-align: center;
}

.sidebar-footer {
  padding: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.collapse-btn {
  width: 100%;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: var(--sidebar-text);
  border-radius: 4px;
  padding: 0.4rem;
  cursor: pointer;
  font-size: 1rem;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
