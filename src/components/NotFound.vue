<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <main class="not-found">
    <h1>Page not found</h1>
    <p>
      We couldn't find <code class="requested-url">{{ route.fullPath }}</code>. The link may be outdated or mistyped.
    </p>
    <nav class="not-found-links">
      <router-link to="/" class="home-link">Home</router-link>
      <router-link to="/menu" class="menu-link">Menu</router-link>
    </nav>
  </main>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
  background: var(--bg-light);
  color: var(--text-primary);
}
.requested-url {
  word-break: break-all;
}
.not-found-links {
  display: flex;
  gap: 1.5rem;
}
.not-found-links a {
  color: var(--primary-color);
  font-weight: 600;
}
</style>
