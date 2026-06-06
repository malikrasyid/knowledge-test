export interface Transaction {
  id: string
  code: string

  transactionDate: string

  productType:
    | 'OLI'
    | 'TAMBAL_BAN'
    | 'ASURANSI'

  quantity: number

  unitPrice: number

  totalPrice: number

  paymentType:
    | 'GOPAY'
    | 'EMONEY'
    | 'SHOPEE'
    | 'CASH'

  createdAt: string
  updatedAt: string
}