<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
})

const api =
  useTransactions()

const loading = ref(false)

const form = reactive({
  transactionDate: '',
  productType: '',
  quantity: 1,
  paymentType: '',
})

async function handleSubmit() {
  try {
    loading.value = true

    await api.createTransaction({
      transactionDate:
        form.transactionDate,

      productType:
        form.productType,

      quantity:
        Number(form.quantity),

      paymentType:
        form.paymentType,
    })

    await navigateTo('/transactions')
  } catch (error: any) {
    console.log(error.response?.data)
    console.log(error.response?.status)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="
      max-w-3xl
      mx-auto
      p-6
    "
  >
    <TransactionsForm
      v-model="form"
      :loading="loading"
      @submit="handleSubmit"
    />
  </div>
</template>