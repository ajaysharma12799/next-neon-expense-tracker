import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BarChart3, DollarSign, PieChart } from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-gray-900" />
            <span className="text-xl font-semibold text-gray-900">
              Expense Tracker
            </span>
          </div>
          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton>
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button
                  size="sm"
                  className="bg-[#6c47ff] hover:bg-[#5a3ce6] text-white"
                >
                  Sign Up
                </Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  Dashboard
                </Button>
              </Link>
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Track Your Finances
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Take control of your money with our simple and powerful expense
              tracking tool.
            </p>
            <SignedOut>
              <SignUpButton>
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Start Tracking
                </Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Go to Dashboard
                </Button>
              </Link>
            </SignedIn>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Simple. Powerful. Effective.
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need to manage your finances
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <BarChart3 className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Track Expenses
                </h3>
                <p className="text-gray-600">
                  Monitor your spending with detailed categorization
                </p>
              </div>

              <div className="text-center p-6">
                <DollarSign className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Manage Income
                </h3>
                <p className="text-gray-600">
                  Keep track of all your income sources
                </p>
              </div>

              <div className="text-center p-6">
                <PieChart className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  View Analytics
                </h3>
                <p className="text-gray-600">
                  Get insights into your spending patterns
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Take Control?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Start tracking your finances today
            </p>
            <SignedOut>
              <SignUpButton>
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Get Started Now
                </Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Go to Dashboard
                </Button>
              </Link>
            </SignedIn>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            &copy; 2024 Expense Tracker. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
