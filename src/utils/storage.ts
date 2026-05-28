import type { Transaction } from '../types/transaction'

const STORAGE_KEY = 'bookkeeping.transactions.v1'

export function loadTransactions(): Transaction[] {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY)
    if (!rawValue) {
      return []
    }

    const parsedValue: unknown = JSON.parse(rawValue)
    if (!Array.isArray(parsedValue)) {
      return []
    }

    return parsedValue.filter(isTransaction)
  } catch {
    return []
  }
}

export function saveTransactions(transactions: Transaction[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}

function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== 'object') {
    return false
  }

  const transaction = value as Record<string, unknown>
  return (
    typeof transaction.id === 'string' &&
    typeof transaction.amount === 'number' &&
    (transaction.type === 'income' || transaction.type === 'expense') &&
    typeof transaction.category === 'string' &&
    typeof transaction.note === 'string' &&
    typeof transaction.date === 'string'
  )
}
