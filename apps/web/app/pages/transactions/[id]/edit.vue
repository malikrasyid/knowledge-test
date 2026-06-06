<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
})

const route = useRoute()

const transactionsApi =
  useTransactions()

const loading = ref(false)

const form = reactive({
  transactionDate: '',
  productType: '',
  quantity: 1,
  paymentType: '',
})

async function loadData() {
  try {
    loading.value = true

    const transaction =
      await transactionsApi.getTransaction(
        route.params.id as string,
      )

    form.transactionDate =
      transaction.transactionDate
        .slice(0, 16)

    form.productType =
      transaction.productType

    form.quantity =
      transaction.quantity

    form.paymentType =
      transaction.paymentType
  } finally {
    loading.value = false
  }
}

async function handleSubmit() {
  try {
    loading.value = true

    await transactionsApi.updateTransaction(
      route.params.id as string,
      {
        transactionDate:
          form.transactionDate,

        productType:
          form.productType,

        quantity:
          Number(form.quantity),

        paymentType:
          form.paymentType,
      },
    )

    await navigateTo(
      '/transactions',
    )
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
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