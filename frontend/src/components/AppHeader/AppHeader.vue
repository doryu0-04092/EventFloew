<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useTheme } from '../../composables/useTheme'
import { useAuth } from '../../composables/useAuth'

const { theme, toggleTheme } = useTheme()
const { logout } = useAuth()
const router = useRouter()

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="app-header">
    <span class="title">EventFlow</span>
    <div class="actions">
      <button type="button" class="icon-btn" @click="toggleTheme">
        {{ theme === 'light' ? '🌙' : '☀️' }}
      </button>
      <button type="button" class="logout-btn" @click="handleLogout">ログアウト</button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.title {
  font-size: 18px;
  font-weight: 700;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 14px;
}

.logout-btn {
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 13px;
}
</style>
