import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { TransactionProvider } from './components/TransactionProvider'
import { HomePage } from './pages/HomePage'
import { StatisticsPage } from './pages/StatisticsPage'
import { TransactionFormPage } from './pages/TransactionFormPage'

function App() {
  return (
    <TransactionProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="stats" element={<StatisticsPage />} />
          <Route path="transactions/new" element={<TransactionFormPage />} />
          <Route path="transactions/:id/edit" element={<TransactionFormPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </TransactionProvider>
  )
}

export default App
