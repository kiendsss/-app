import { Edit3, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Transaction } from '../types/transaction'
import { formatCurrency, formatDate } from '../utils/formatters'

interface TransactionListProps {
  transactions: Transaction[]
  onDelete?: (transaction: Transaction) => void
}

export function TransactionList({
  transactions,
  onDelete,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-medium text-slate-900">本月还没有记账记录</p>
        <Link
          to="/transactions/new"
          className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-emerald-700 px-4 text-sm font-medium text-white hover:bg-emerald-800"
        >
          添加一笔
        </Link>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      {transactions.map((transaction) => (
        <article
          key={transaction.id}
          className="flex items-center gap-3 border-b border-slate-100 p-4 last:border-b-0"
        >
          <div
            className={[
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
              transaction.type === 'income'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-rose-100 text-rose-700',
            ].join(' ')}
          >
            {transaction.type === 'income' ? '收' : '支'}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <h3 className="truncate font-medium text-slate-950">
                {transaction.category}
              </h3>
              <p
                className={[
                  'shrink-0 font-semibold',
                  transaction.type === 'income'
                    ? 'text-emerald-700'
                    : 'text-rose-700',
                ].join(' ')}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </p>
            </div>
            <p className="mt-1 truncate text-sm text-slate-500">
              {formatDate(transaction.date)}
              {transaction.note ? ` · ${transaction.note}` : ''}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Link
              to={`/transactions/${transaction.id}/edit`}
              aria-label="编辑记录"
              className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
            >
              <Edit3 size={17} />
            </Link>
            {onDelete ? (
              <button
                type="button"
                aria-label="删除记录"
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                onClick={() => onDelete(transaction)}
              >
                <Trash2 size={17} />
              </button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  )
}
