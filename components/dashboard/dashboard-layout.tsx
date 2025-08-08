"use client";

import { ReactNode } from "react";
import { DollarSign } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-6 h-6 text-blue-600" />
              <span className="text-lg font-semibold text-gray-900">
                Expense Tracker
              </span>
            </div>
            <UserButton />
          </div>
        </div>
      </header>
      <main className="mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}
