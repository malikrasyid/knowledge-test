<script setup lang="ts">
import {
  PAYMENT_OPTIONS,
  PRODUCT_OPTIONS,
} from '~/constants/transaction'

export interface TransactionFormData {
  transactionDate: string
  productType: string
  quantity: number
  paymentType: string
}

const props = defineProps<{
  loading?: boolean
}>()

const emit = defineEmits<{
  submit: []
}>()

const model =
  defineModel<TransactionFormData>({
    required: true,
  })

const selectedProduct = computed(
  () =>
    PRODUCT_OPTIONS.find(
      (item) =>
        item.value ===
        model.value.productType,
    ),
)

const unitPrice = computed(
  () =>
    selectedProduct.value?.price ??
    0,
)

const totalPrice = computed(
  () =>
    unitPrice.value *
    Number(
      model.value.quantity || 0,
    ),
)
</script>

<template>
  <UCard>
    <template #header>
      <h1
        class="
          text-2xl
          font-bold
        "
      >
        Transaction Form
      </h1>
    </template>

    <form
      class="space-y-6"
      @submit.prevent="
        emit('submit')
      "
    >
      <UFormField
        label="Transaction Date"
      >
        <UInput
          v-model="
            model.transactionDate
          "
          type="datetime-local"
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Product"
      >
        <USelect
          v-model="
            model.productType
          "
          :items="
            PRODUCT_OPTIONS
          "
          value-key="value"
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Quantity"
      >
        <UInput
          v-model="
            model.quantity
          "
          type="number"
          min="1"
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Unit Price"
      >
        <UInput
          :model-value="
            unitPrice
          "
          readonly
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Total Price"
      >
        <UInput
          :model-value="
            totalPrice
          "
          readonly
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Payment Type"
      >
        <USelect
          v-model="
            model.paymentType
          "
          :items="
            PAYMENT_OPTIONS
          "
          value-key="value"
          class="w-full"
        />
      </UFormField>

      <div
        class="
          flex
          justify-end
          gap-3
        "
      >
        <UButton
          color="neutral"
          variant="outline"
          to="/transactions"
        >
          Cancel
        </UButton>

        <UButton
          color="primary"
          type="submit"
          :loading="loading"
        >
          Save
        </UButton>
      </div>
    </form>
  </UCard>
</template>