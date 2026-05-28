import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Transaction, TransactionInput } from '../types/transaction'
import { loadTransactions, saveTransactions } from '../utils/storage'
import { TransactionContext } from '../utils/transactionContext'

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadTransactions(),
  )

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  const addTransaction = useCallback((input: TransactionInput) => {
    const transaction: Transaction = {
      ...input,
      id: crypto.randomUUID(),
    }

    setTransactions((current) =>
      [transaction, ...current].sort((a, b) => b.date.localeCompare(a.date)),
    )
    return transaction
  }, [])

  const updateTransaction = useCallback(
    (id: string, input: TransactionInput) => {
      setTransactions((current) =>
        current
          .map((transaction) =>
            transaction.id === id ? { ...input, id } : transaction,
          )
          .sort((a, b) => b.date.localeCompare(a.date)),
      )
    },
    [],
  )

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    )
  }, [])

  const getTransactionById = useCallback(
    (id: string) => transactions.find((transaction) => transaction.id === id),
    [transactions],
  )

  const value = useMemo(
    () => ({
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      getTransactionById,
    }),
    [
      addTransaction,
      deleteTransaction,
      getTransactionById,
      transactions,
      updateTransaction,
    ],
  )

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  )
}
