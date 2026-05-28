import { Save } from 'lucide-react'
import { format } from 'date-fns'
import { useMemo, useState, type FormEvent } from 'react'
import type {
  Transaction,
  TransactionInput,
  TransactionType,
} from '../types/transaction'
import { getCategoriesByType } from '../utils/categories'

interface AddTransactionProps {
  transaction?: Transaction
  onSubmit: (input: TransactionInput) => void
}

export function AddTransaction({
  transaction,
  onSubmit,
}: AddTransactionProps) {
  const [type, setType] = useState<TransactionType>(
    transaction?.type ?? 'expense',
  )
  const [amount, setAmount] = useState(
    transaction ? String(transaction.amount) : '',
  )
  const [category, setCategory] = useState(
    transaction?.category ?? getCategoriesByType(type)[0].label,
  )
  const [date, setDate] = useState(
    transaction?.date ?? format(new Date(), 'yyyy-MM-dd'),
  )
  const [note, setNote] = useState(transaction?.note ?? '')
  const [error, setError] = useState('')

  const categories = useMemo(() => getCategoriesByType(type), [type])

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType)
    setCategory(getCategoriesByType(nextType)[0].label)
    setError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('请输入大于 0 的金额')
      return
    }

    onSubmit({
      amount: Math.round(parsedAmount * 100) / 100,
      type,
      category,
      date,
      note: note.trim(),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-slate-200 bg-white p-4"
    >
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
        {(['expense', 'income'] as const).map((option) => (
          <button
            key={option}
            type="button"
            className={[
              'h-11 rounded-md text-sm font-semibold',
              type === option
                ? option === 'income'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-rose-700 text-white'
                : 'text-slate-600',
            ].join(' ')}
            onClick={() => handleTypeChange(option)}
          >
            {option === 'income' ? '收入' : '支出'}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">金额</span>
        <input
          autoFocus
          inputMode="decimal"
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(event) => {
            setAmount(event.target.value)
            setError('')
          }}
          placeholder="0.00"
          className="mt-2 h-16 w-full rounded-lg border border-slate-300 px-4 text-3xl font-semibold outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">分类</span>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="mt-2 h-12 w-full rounded-lg border border-slate-300 bg-white px-3 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
        >
          {categories.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">日期</span>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="mt-2 h-12 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">备注</span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={3}
          placeholder="可选"
          className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
        />
      </label>

      {error ? (
        <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
      >
        <Save size={18} />
        保存
      </button>
    </form>
  )
}
