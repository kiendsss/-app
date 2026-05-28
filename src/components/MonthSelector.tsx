import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addMonths, parseISO } from 'date-fns'
import { formatMonth, toMonthKey } from '../utils/formatters'

interface MonthSelectorProps {
  month: string
  onChange: (month: string) => void
}

export function MonthSelector({ month, onChange }: MonthSelectorProps) {
  const currentMonth = parseISO(`${month}-01`)

  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2">
      <button
        type="button"
        aria-label="上个月"
        className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
        onClick={() => onChange(toMonthKey(addMonths(currentMonth, -1)))}
      >
        <ChevronLeft size={20} />
      </button>
      <strong className="text-base font-semibold text-slate-950">
        {formatMonth(month)}
      </strong>
      <button
        type="button"
        aria-label="下个月"
        className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
        onClick={() => onChange(toMonthKey(addMonths(currentMonth, 1)))}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )
}
