<script setup lang="ts">
const route = useRoute()

const isLoginPage = computed(
  () => route.path === '/login',
)
</script>

<template>
  <div
    class="
      min-h-screen
      bg-gradient-to-b
      from-indigo-50
      via-white
      to-white
    "
  >
    <AppHeader />

    <main
      class="
        max-w-7xl
        mx-auto
        px-6
        py-8
      "
    >
      <slot />
    </main>
  </div>
</template>