<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const auth = useAuth()

const loading = ref(false)

const errorMessage = ref('')

const form = reactive({
  username: '',
  password: '',
})

async function handleSubmit() {
  try {
    loading.value = true

    errorMessage.value = ''

    await auth.login(
      form.username,
      form.password,
    )

    await navigateTo(
      '/transactions',
    )
  } catch (error: any) {
    errorMessage.value =
      error?.response?.data?.message ??
      'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <LoginCard
    v-model="form"
    :loading="loading"
    :error="errorMessage"
    @submit="handleSubmit"
  />
</template>