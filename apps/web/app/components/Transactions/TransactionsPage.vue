<script setup lang="ts">
const emit = defineEmits<{
  refresh: [
    {
      from?: string
      to?: string
    },
  ]
}>()

const props = defineProps<{
  loading?: boolean
}>()

const filters = reactive({
  from: '',
  to: '',
})
</script>

<template>
  <div class="space-y-8">
  <div
    class="
      flex
      items-center
      justify-between
    "
  >
    <div>
      <h1
        class="
          text-3xl
          font-bold
        "
      >
        Transactions
      </h1>

      <p
        class="
          mt-1
          text-sm
          text-gray-500
        "
      >
        Manage and monitor transactions
      </p>
    </div>

    <UButton
      color="primary"
      icon="i-lucide-plus"
      size="lg"
      to="/transactions/create"
    >
      Add Transaction
    </UButton>
  </div>

    <slot />
  </div>
</template>