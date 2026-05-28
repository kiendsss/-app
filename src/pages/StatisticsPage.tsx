import { useMemo, useState } from 'react'
import { CategoryStats } from '../components/CategoryStats'
import { MonthSelector } from '../components/MonthSelector'
import { SummaryCards } from '../components/SummaryCards'
import { useTransactions } from '../hooks/useTransactions'
import { toMonthKey } from '../utils/formatters'
import {
  getExpenseCategoryStats,
  getMonthlySummary,
  getMonthlyTransactions,
} from '../utils/statistics'

export function StatisticsPage() {
  const [month, setMonth] = useState(() => toMonthKey(new Date()))
  const { transactions } = useTransactions()

  const monthlyTransactions = useMemo(
    () => getMonthlyTransactions(transactions, month),
    [month, transactions],
  )
  const summary = useMemo(
    () => getMonthlySummary(monthlyTransactions),
    [monthlyTransactions],
  )
  const categoryStats = useMemo(
    () => getExpenseCategoryStats(monthlyTransactions),
    [monthlyTransactions],
  )

  return (
    <div className="space-y-5">
      <MonthSelector month={month} onChange={setMonth} />
      <SummaryCards summary={summary} />
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-950">支出分类统计</h2>
        <CategoryStats stats={categoryStats} />
      </section>
    </div>
  )
}
