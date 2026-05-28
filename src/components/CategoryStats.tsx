import type { CategoryStat } from '../utils/statistics'
import { formatCurrency } from '../utils/formatters'

interface CategoryStatsProps {
  stats: CategoryStat[]
}

export function CategoryStats({ stats }: CategoryStatsProps) {
  if (stats.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
        本月还没有支出分类数据
      </div>
    )
  }

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      {stats.map((stat) => (
        <div key={stat.category}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-slate-900">{stat.category}</span>
            <span className="text-slate-500">
              {formatCurrency(stat.amount)} · {stat.percent}%
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-rose-500"
              style={{ width: `${Math.max(stat.percent, 4)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
