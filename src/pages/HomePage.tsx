import { useMemo, useState } from 'react'
import { MonthSelector } from '../components/MonthSelector'
import { SummaryCards } from '../components/SummaryCards'
import { TransactionList } from '../components/TransactionList'
import { useTransactions } from '../hooks/useTransactions'
import type { Transaction } from '../types/transaction'
import { toMonthKey } from '../utils/formatters'
import {
  getMonthlySummary,
  getMonthlyTransactions,
} from '../utils/statistics'

export function HomePage() {
  const [month, setMonth] = useState(() => toMonthKey(new Date()))
  const { transactions, deleteTransaction } = useTransactions()

  const monthlyTransactions = useMemo(
    () => getMonthlyTransactions(transactions, month),
    [month, transactions],
  )
  const summary = useMemo(
    () => getMonthlySummary(monthlyTransactions),
    [monthlyTransactions],
  )

  function handleDelete(transaction: Transaction) {
    const confirmed = window.confirm(
      `确定删除 ${transaction.category} ${transaction.amount} 元这笔记录吗？`,
    )
    if (confirmed) {
      deleteTransaction(transaction.id)
    }
  }

  return (
    <div className="space-y-5">
      <MonthSelector month={month} onChange={setMonth} />
      <SummaryCards summary={summary} />
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-950">最近记录</h2>
          <p className="text-sm text-slate-500">
            共 {monthlyTransactions.length} 笔
          </p>
        </div>
        <TransactionList
          transactions={monthlyTransactions}
          onDelete={handleDelete}
        />
      </section>
    </div>
  )
}
