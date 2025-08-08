"use client";

import { Transaction, TransactionFormData, DashboardStats } from "@/lib/types";
import { createContext, useContext, useState, useEffect } from "react";

interface IExpenseContext {
  expenses: Transaction[];
  getStats: () => DashboardStats;
  addTransaction: (transaction: TransactionFormData) => Promise<void>;
  updateTransaction: (
    id: string,
    transaction: TransactionFormData
  ) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  getTransactionById: (id: string) => Promise<TransactionFormData | undefined>;
  getTransactions: () => Promise<Transaction[]>;
  refreshTransactions: () => Promise<void>;
}

interface IExpenseProviderProps {
  children: React.ReactNode;
}

export const ExpenseContext = createContext<IExpenseContext | null>(null);

const ExpenseProvider = ({ children }: IExpenseProviderProps) => {
  const [expenses, setExpenses] = useState<Transaction[]>([]);

  const addTransaction = async (transaction: TransactionFormData) => {
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      });

      if (!response.ok) {
        throw new Error("Failed to add transaction");
      }

      const result = await response.json();
      console.log("Transaction added:", result);

      // Refresh transactions after adding
      await refreshTransactions();
    } catch (error) {
      console.error("Error adding transaction:", error);
      throw error;
    }
  };

  const updateTransaction = async (
    id: string,
    transaction: TransactionFormData
  ) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      });

      if (!response.ok) {
        throw new Error("Failed to update transaction");
      }

      const result = await response.json();
      console.log("Transaction updated:", result);

      // Refresh transactions after updating
      await refreshTransactions();
    } catch (error) {
      console.error("Error updating transaction:", error);
      throw error;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete transaction");
      }

      const result = await response.json();
      console.log("Transaction deleted:", result);

      // Refresh transactions after deleting
      await refreshTransactions();
    } catch (error) {
      console.error("Error deleting transaction:", error);
      throw error;
    }
  };

  const getTransactionById = async (
    id: string
  ): Promise<TransactionFormData | undefined> => {
    try {
      const response = await fetch(`/api/transactions/${id}`);

      if (!response.ok) {
        if (response.status === 404) {
          return undefined;
        }
        throw new Error("Failed to fetch transaction");
      }

      const data = await response.json();
      const transaction = data.transaction;

      // Transform to TransactionFormData format
      return {
        title: transaction.title,
        amount: transaction.amount,
        category: transaction.category,
        type: transaction.type,
        description: transaction.description,
        date: new Date(transaction.date),
      };
    } catch (error) {
      console.error("Error fetching transaction:", error);
      return undefined;
    }
  };

  const getTransactions = async (): Promise<Transaction[]> => {
    try {
      const response = await fetch("/api/transactions");

      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const data = await response.json();
      return data.transactions || [];
    } catch (error) {
      console.error("Error fetching transactions:", error);
      return [];
    }
  };

  const refreshTransactions = async () => {
    try {
      const transactions = await getTransactions();
      setExpenses(transactions);
    } catch (error) {
      console.error("Error refreshing transactions:", error);
    }
  };

  // Load transactions on component mount
  useEffect(() => {
    refreshTransactions();
  }, []);

  const getStats = (): DashboardStats => {
    // Calculate stats from local state for immediate response
    const totalIncome = expenses
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = expenses
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const netBalance = totalIncome - totalExpenses;

    // Calculate monthly stats (current month)
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyTransactions = expenses.filter((t) => {
      const transactionDate = new Date(t.date);
      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    });

    const monthlyIncome = monthlyTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyExpenses = monthlyTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      netBalance,
      monthlyIncome,
      monthlyExpenses,
      transactionCount: expenses.length,
    };
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        getStats,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        getTransactionById,
        getTransactions,
        refreshTransactions,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenseContext = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenseContext must be used within an ExpenseProvider");
  }
  return context;
};

export default ExpenseProvider;
