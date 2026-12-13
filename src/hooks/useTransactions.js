
import useLocalStore from './useLocalStore'

import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from '../lib/transactionService'

export default function useTransactions() {
  const transactions = useLocalStore(getTransactions)

  return {
    transactions,
    addTransaction: createTransaction,
    editTransaction: updateTransaction,
    removeTransaction: deleteTransaction,
  }
}
