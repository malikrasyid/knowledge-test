<script setup lang="ts">
const { user, logout } = useAuth()
</script>

<template>
  <header
    class="
      sticky
      top-0
      z-50
      bg-white/80
      backdrop-blur
      shadow-sm
    "
  >
    <div
      class="
        max-w-7xl
        mx-auto
        px-6
        h-16
        flex
        items-center
        justify-between
      "
    >
      <div>
        <h1
          class="
            text-xl
            font-bold
            text-indigo-600
          "
        >
          Knowledge Test
        </h1>

        <p
          class="
            text-xs
            text-gray-500
          "
        >
          Transaction Management
        </p>
      </div>

      <div
        class="
          flex
          items-center
          gap-3
        "
      >
        <UBadge
          color="neutral"
          variant="soft"
        >
          {{ user?.username }}
        </UBadge>

        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-log-out"
          @click="logout"
        >
          Logout
        </UButton>
      </div>
    </div>
  </header>
</template>