<script setup lang="ts">
defineProps<{
  open: boolean
}>()

const emit = defineEmits([
  'close',
  'confirm',
])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
      "
    >
      <div
        class="
          absolute
          inset-0
          bg-black/50
        "
        @click="
          emit('close')
        "
      />

      <div
        class="
          relative
          w-full
          max-w-md
          rounded-3xl
          bg-white
          p-6
          shadow-2xl
        "
      >
        <h2
          class="
            text-xl
            font-semibold
          "
        >
          Delete Transaction
        </h2>

        <p
          class="
            mt-2
            text-slate-500
          "
        >
          Are you sure you want to
          delete this transaction?
        </p>

        <div
          class="
            mt-6
            flex
            justify-end
            gap-3
          "
        >
          <UButton
            color="neutral"
            variant="outline"
            @click="
              emit('close')
            "
          >
            Cancel
          </UButton>

          <UButton
            color="error"
            @click="
              emit('confirm')
            "
          >
            Delete
          </UButton>
        </div>
      </div>
    </div>
  </Teleport>
</template>