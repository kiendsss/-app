export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  amount: number
  type: TransactionType
  category: string
  note: string
  date: string
}

export type TransactionInput = Omit<Transaction, 'id'>

export interface CategoryOption {
  label: string
  type: TransactionType
}
