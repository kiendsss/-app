import { createContext } from 'react'
import type { Transaction, TransactionInput } from '../types/transaction'

export interface TransactionContextValue {
  transactions: Transaction[]
  addTransaction: (input: TransactionInput) => Transaction
  updateTransaction: (id: string, input: TransactionInput) => void
  deleteTransaction: (id: string) => void
  getTransactionById: (id: string) => Transaction | undefined
}

export const TransactionContext =
  createContext<TransactionContextValue | null>(null)
