import type { CategoryOption, TransactionType } from '../types/transaction'

export const EXPENSE_CATEGORIES = [
  '餐饮',
  '交通',
  '购物',
  '娱乐',
  '居住',
  '医疗',
  '教育',
  '其他',
] as const

export const INCOME_CATEGORIES = [
  '工资',
  '奖金',
  '兼职',
  '投资',
  '礼金',
  '其他',
] as const

export const CATEGORY_OPTIONS: CategoryOption[] = [
  ...EXPENSE_CATEGORIES.map((label) => ({ label, type: 'expense' as const })),
  ...INCOME_CATEGORIES.map((label) => ({ label, type: 'income' as const })),
]

export function getCategoriesByType(type: TransactionType) {
  return CATEGORY_OPTIONS.filter((category) => category.type === type)
}
