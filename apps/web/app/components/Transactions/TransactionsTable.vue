<script setup lang="ts">
import {
  FlexRender,
  getCoreRowModel,
  useVueTable,
  createColumnHelper,
} from '@tanstack/vue-table'

import type { Transaction } from '~/types/transaction'

const props = defineProps<{
  data: Transaction[]
}>()

const emit = defineEmits<{
  edit: [id: string]
  delete: [id: string]
}>()

const columnHelper =
  createColumnHelper<Transaction>()

const columns = [
  columnHelper.display({
    id: 'no',
    header: 'No',
    cell: (info) =>
      info.row.index + 1,
  }),

  columnHelper.accessor(
    'code',
    {
      header: 'Code',
    },
  ),

  columnHelper.accessor(
    'transactionDate',
    {
      header: 'Transaction Date',

      cell: (info) =>
        new Date(
          info.getValue(),
        ).toLocaleString(),
    },
  ),

  columnHelper.accessor(
    'productType',
    {
      header: 'Product',
    },
  ),

  columnHelper.accessor(
    'quantity',
    {
      header: 'Quantity',
    },
  ),

  columnHelper.accessor(
    'totalPrice',
    {
      header: 'Total Price',

      cell: (info) =>
        new Intl.NumberFormat(
          'id-ID',
        ).format(
          Number(
            info.getValue(),
          ),
        ),
    },
  ),

  columnHelper.accessor(
    'paymentType',
    {
      header: 'Payment',
    },
  ),

  columnHelper.display({
    id: 'actions',

    header: 'Actions',

    cell: (info) => info.row.original,
  }),
]

const table = useVueTable({
  get data() {
    return props.data
  },

  columns,

  getCoreRowModel:
    getCoreRowModel(),
})
</script>

<template>
  <div
    class="
      overflow-hidden
      rounded-2xl
      bg-white
      shadow-sm
    "
  >
    <table
      class="
        w-full
        text-sm
      "
    >
      <thead>
        <tr
          v-for="headerGroup in table.getHeaderGroups()"
          :key="headerGroup.id"
        >
          <th
            v-for="header in headerGroup.headers"
            :key="header.id"
            class="
              border-b
              bg-gray-50
              px-4
              py-3
              text-left
              text-xs
              font-semibold
              uppercase
              tracking-wide
              text-gray-600
            "
          >
            <FlexRender
              :render="
                header.column
                  .columnDef
                  .header
              "
              :props="
                header.getContext()
              "
            />
          </th>
        </tr>
      </thead>

      <tbody
        v-if="table.getRowModel().rows.length"
      >
        <tr
          v-for="row in table.getRowModel().rows"
          :key="row.id"
          class="
            hover:bg-gray-50
            transition-colors
          "
        >
          <td
            v-for="cell in row.getVisibleCells()"
            :key="cell.id"
            class="
              border-b
              border-gray-100
              px-4
              py-4
              text-sm
            "
          >
            <template
              v-if="
                cell.column.id ===
                'actions'
              "
            >
              <div
                class="
                  flex
                  gap-2
                "
              >
                <UButton
                  size="xs"
                  variant="outline"
                  @click="
                    emit(
                      'edit',
                      row.original.id,
                    )
                  "
                >
                  Edit
                </UButton>

                <UButton
                  variant="soft"
                  size="xs"
                  color="error"
                  @click="
                    emit(
                      'delete',
                      row.original.id,
                    )
                  "
                >
                  Delete
                </UButton>
              </div>
            </template>

            <template v-else>
              <FlexRender
                :render="
                  cell.column
                    .columnDef.cell
                "
                :props="
                  cell.getContext()
                "
              />
            </template>
          </td>
        </tr>
      </tbody>

      <tbody v-else>
        <tr>
          <td
            :colspan="columns.length"
            class="
              py-12
              text-center
              text-gray-500
            "
          >
            No transactions found
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>