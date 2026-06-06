<script setup lang="ts">
const filters = reactive({
  from: '',
  to: '',
})

const emit = defineEmits<{
  apply: [
    {
      from?: string
      to?: string
    },
  ]
}>()

function handleApply() {
  emit('apply', {
    from: filters.from || undefined,
    to: filters.to || undefined,
  })
}

function handleReset() {
  filters.from = ''
  filters.to = ''

  emit('apply', {})
}
</script>

<template>
  <div
    class="
      rounded-2xl
      bg-white
      shadow-sm
      ring-1
      ring-gray-100
      p-6
    "
  >
    <div
      class="
        flex
        items-center
        justify-between
        mb-4
      "
    >
      <div>
        <h2
          class="
            text-sm
            font-semibold
          "
        >
          Filters
        </h2>

        <p
          class="
            text-xs
            text-gray-500
          "
        >
          Filter transactions by date range
        </p>

        <UBadge
            v-if="filters.from || filters.to"
            color="primary"
            variant="soft"
            >
            Filter Active
            </UBadge>
      </div>
    </div>

    <div
      class="
        grid
        gap-4
        md:grid-cols-4
      "
    >
      <UFormField label="From">
        <UInput
          v-model="filters.from"
          type="date"
        />
      </UFormField>

      <UFormField label="To">
        <UInput
          v-model="filters.to"
          type="date"
        />
      </UFormField>

      <div
        class="
          flex
          items-end
        "
      >
        <UButton
          color="primary"
          block
          icon="i-lucide-filter"
          @click="handleApply"
        >
          Apply
        </UButton>
      </div>

      <div
        class="
          flex
          items-end
        "
      >
        <UButton
          block
          color="neutral"
          variant="solid"
          icon="i-lucide-rotate-ccw"
          @click="handleReset"
        >
          Reset
        </UButton>
      </div>
    </div>
  </div>
</template>