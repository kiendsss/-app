import type { Transaction } from '../types/transaction'

export interface MonthlySummary {
  income: number
  expense: number
  balance: number
}

export interface CategoryStat {
  category: string
  amount: number
  percent: number
}

export function getMonthlyTransactions(
  transactions: Transaction[],
  month: string,
) {
  return transactions.filter((transaction) => transaction.date.startsWith(month))
}

export function getMonthlySummary(transactions: Transaction[]): MonthlySummary {
  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)
  const expense = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)

  return {
    income,
    expense,
    balance: income - expense,
  }
}

export function getExpenseCategoryStats(
  transactions: Transaction[],
): CategoryStat[] {
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === 'expense',
  )
  const totalExpense = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  )
  const totalsByCategory = expenseTransactions.reduce<Record<string, number>>(
    (totals, transaction) => {
      totals[transaction.category] =
        (totals[transaction.category] ?? 0) + transaction.amount
      return totals
    },
    {},
  )

  return Object.entries(totalsByCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percent: totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
}
