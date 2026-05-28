import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AddTransaction } from '../components/AddTransaction'
import { useTransactions } from '../hooks/useTransactions'
import type { TransactionInput } from '../types/transaction'

export function TransactionFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    addTransaction,
    getTransactionById,
    updateTransaction,
  } = useTransactions()
  const existingTransaction = id ? getTransactionById(id) : undefined
  const isEditing = Boolean(id)

  if (isEditing && !existingTransaction) {
    return <Navigate to="/" replace />
  }

  function handleSubmit(input: TransactionInput) {
    if (id) {
      updateTransaction(id, input)
    } else {
      addTransaction(input)
    }

    navigate('/')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          aria-label="返回"
          className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-sm text-slate-500">
            {isEditing ? '编辑记录' : '新增记录'}
          </p>
          <h2 className="text-xl font-semibold text-slate-950">
            {isEditing ? '修改这一笔' : '记一笔收支'}
          </h2>
        </div>
      </div>

      <AddTransaction
        transaction={existingTransaction}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
