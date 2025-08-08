"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useExpenseContext } from "@/context/expense-context";
import { ExpenseFormData } from "@/lib/types";

interface DeleteExpenseDialogProps {
  expenseId: string;
  onClose: () => void;
}

export default function DeleteExpenseDialog({
  expenseId,
  onClose,
}: DeleteExpenseDialogProps) {
  const { getTransactionById, deleteTransaction } = useExpenseContext();
  const [expense, setExpense] = useState<ExpenseFormData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch expense data when component mounts
  useEffect(() => {
    const fetchExpense = async () => {
      try {
        setIsLoading(true);
        const expenseData = await getTransactionById(expenseId);
        if (expenseData) {
          setExpense(expenseData);
        }
      } catch (error) {
        console.error("Error fetching expense:", error);
        toast.error("Failed to load expense data");
        onClose();
      } finally {
        setIsLoading(false);
      }
    };

    if (expenseId) {
      fetchExpense();
    }
  }, [expenseId, getTransactionById, onClose]);

  if (isLoading) {
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px]">
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
              <p className="text-sm text-gray-500">Loading expense...</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!expense) {
    return null;
  }

  const handleDelete = async () => {
    try {
      await deleteTransaction(expenseId);
      onClose();
      toast.success("Expense deleted successfully!");
    } catch (error) {
      console.error("Error deleting expense:", error);
      toast.error("Failed to delete expense");
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Delete Expense
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this expense? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="space-y-2">
            <div>
              <span className="font-medium text-gray-700">Title: </span>
              <span>{expense.title}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Amount: </span>
              <span className="font-semibold">
                {formatCurrency(expense.amount)}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Category: </span>
              <span>{expense.category}</span>
            </div>
            {expense.description && (
              <div>
                <span className="font-medium text-gray-700">Description: </span>
                <span>{expense.description}</span>
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete Expense
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
