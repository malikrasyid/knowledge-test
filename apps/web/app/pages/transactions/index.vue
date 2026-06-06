<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
})

const transactionsApi =
  useTransactions()

const loading = ref(false)

const transactions = ref([])

const selectedId =
  ref<string | null>(null)

const showDeleteModal =
  ref(false)

async function loadData(
  filters?: {
    from?: string
    to?: string
  },
) {
  try {
    loading.value = true

    transactions.value =
      await transactionsApi.getTransactions(filters)
  } finally {
    loading.value = false
  }
}

function handleDelete(id: string) {
  selectedId.value = id

  showDeleteModal.value = true
}

async function confirmDelete() {
  if (!selectedId.value) {
    return
  }

  await transactionsApi.deleteTransaction(
    selectedId.value,
  )

  showDeleteModal.value =
    false

  selectedId.value = null

  await loadData()
}

onMounted(loadData)
</script>

<template>
  <div
    class="
      max-w-7xl
      mx-auto
      p-6
    "
  >
    <TransactionsPage>
      <TransactionsFilter
        @apply="loadData"
      />
      
      <TransactionsTable
        :data="transactions"
        @edit="navigateTo(`/transactions/${$event}/edit`)"
        @delete="handleDelete"
      />

      <TransactionsDeleteModal
        :open="showDeleteModal"
        @close="
          showDeleteModal = false
        "
        @confirm="confirmDelete"
      />
      
    </TransactionsPage>
  </div>
</template>