export const useTransactions = () => {
  const { $api } = useNuxtApp()

  async function getTransactions(
    params?: {
      from?: string
      to?: string
    },
  ) {
    const response =
      await $api.get(
        '/transactions',
        {
          params,
        },
      )

    return response.data
  }

  async function getTransaction(
    id: string,
  ) {
    const response =
      await $api.get(
        `/transactions/${id}`,
      )

    return response.data
  }

  async function createTransaction(
    payload: any,
  ) {
    const response =
      await $api.post(
        '/transactions',
        payload,
      )

    return response.data
  }

  async function updateTransaction(
    id: string,
    payload: any,
  ) {
    const response =
      await $api.patch(
        `/transactions/${id}`,
        payload,
      )

    return response.data
  }

  async function deleteTransaction(
    id: string,
  ) {
    await $api.delete(
      `/transactions/${id}`,
    )
  }

  return {
    getTransactions,
    getTransaction,

    createTransaction,
    updateTransaction,
    deleteTransaction,
  }
}