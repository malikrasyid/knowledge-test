<script setup lang="ts">
type LoginForm = {
  username: string
  password: string
}

const model = defineModel<LoginForm>({
  required: true,
})

defineProps<{
  loading?: boolean
  error?: string
}>()

const emit = defineEmits<{
  submit: []
}>()
</script>

<template>
  <div
    class="
      w-full
      max-w-lg
      rounded-3xl
      bg-white
      p-10
      shadow-xl
      shadow-indigo-100/50
      ring-1
      ring-black/5
    "
  >
    <!-- Header -->
    <div class="mb-10 text-center">
      <h1
        class="
          text-4xl
          font-bold
          tracking-tight
          text-slate-900
        "
      >
        Login
      </h1>

      <p
        class="
          mt-3
          text-base
          text-slate-500
        "
      >
        Sign in to continue
      </p>
    </div>

    <form
      class="space-y-6"
      @submit.prevent="emit('submit')"
    >
      <UFormField
        label="Username"
        class="font-medium"
      >
        <UInput
          v-model="model.username"
          size="xl"
          icon="i-lucide-user"
          placeholder="Enter username"
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Password"
        class="font-medium"
      >
        <UInput
          v-model="model.password"
          type="password"
          size="xl"
          icon="i-lucide-lock"
          placeholder="Enter password"
          class="w-full"
        />
      </UFormField>

      <UAlert
        v-if="error"
        color="error"
        variant="soft"
        :title="error"
      />

      <UButton
        color="primary"
        size="xl"
        block
        type="submit"
        :loading="loading"
        class="
          mt-4
          h-14
          rounded-xl
          font-semibold
        "
      >
        Login
      </UButton>
    </form>
  </div>
</template>