import type { MonthlySummary } from '../utils/statistics'
import { formatCurrency } from '../utils/formatters'

interface SummaryCardsProps {
  summary: MonthlySummary
}

const cards = [
  { key: 'income', label: '本月收入', tone: 'text-emerald-700' },
  { key: 'expense', label: '本月支出', tone: 'text-rose-700' },
  { key: 'balance', label: '本月结余', tone: 'text-slate-950' },
] as const

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.key}
          className="rounded-lg border border-slate-200 bg-white p-4"
        >
          <p className="text-sm text-slate-500">{card.label}</p>
          <p className={`mt-2 text-2xl font-semibold ${card.tone}`}>
            {formatCurrency(summary[card.key])}
          </p>
        </article>
      ))}
    </section>
  )
}
