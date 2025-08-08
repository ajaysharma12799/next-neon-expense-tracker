import DashboardLayout from "@/components/dashboard/dashboard-layout";
import StatsCards from "@/components/dashboard/stats-cards";
import ExpenseList from "@/components/dashboard/expense-list";
import AddTransactionDialog from "@/components/dashboard/add-transaction-dialog";
import { Toaster } from "@/components/ui/sonner";
import { checkUser } from "@/lib/check-user";
import ExpenseProvider from "@/context/expense-context";

export default async function Dashboard() {
  await checkUser();
  return (
    <ExpenseProvider>
      <DashboardLayout>
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">
                Track and manage your expenses
              </p>
            </div>
            <AddTransactionDialog />
          </div>

          <StatsCards />
          <ExpenseList />
        </div>
      </DashboardLayout>
      <Toaster />
    </ExpenseProvider>
  );
}
