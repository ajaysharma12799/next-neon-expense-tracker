import { db } from "@/db/drizzle";
import { transactions } from "@/db/schema";
import { TransactionFormData } from "@/lib/types";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const currentSessionUser = await currentUser();

    if (!currentSessionUser?.id) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const transaction: TransactionFormData = await request.json();

    const result = await db.insert(transactions).values({
      userId: currentSessionUser.id,
      amount: transaction.amount,
      description: transaction.description,
      transaction_direction: transaction.type === "income" ? "credit" : "debit",
      transaction_type: transaction.type,
    });

    return NextResponse.json(
      { message: "Transaction added successfully", result },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding transaction:", error);
    return NextResponse.json(
      { error: "Failed to add transaction" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const currentSessionUser = await currentUser();

    if (!currentSessionUser?.id) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const userTransactions = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, currentSessionUser.id));

    // Transform the data to match the expected Transaction interface
    const transformedTransactions = userTransactions.map((t) => ({
      id: t.id.toString(),
      title: t.description, // Using description as title
      amount: t.amount,
      category: "Other", // Default category since it's not in DB schema
      type: t.transaction_type,
      description: t.description,
      date: t.createdAt,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
    }));

    return NextResponse.json(
      { transactions: transformedTransactions },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
