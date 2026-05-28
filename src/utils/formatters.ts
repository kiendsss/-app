import { format, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatMonth(month: string) {
  return format(parseISO(`${month}-01`), 'yyyy 年 M 月', { locale: zhCN })
}

export function formatDate(date: string) {
  return format(parseISO(date), 'M 月 d 日', { locale: zhCN })
}

export function toMonthKey(date: Date) {
  return format(date, 'yyyy-MM')
}
