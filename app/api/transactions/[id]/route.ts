import { db } from "@/db/drizzle";
import { transactions } from "@/db/schema";
import { TransactionFormData } from "@/lib/types";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentSessionUser = await currentUser();

    if (!currentSessionUser?.id) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const transaction = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.id, parseInt(params.id)),
          eq(transactions.userId, currentSessionUser.id)
        )
      )
      .limit(1);

    if (transaction.length === 0) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 }
      );
    }

    const t = transaction[0];
    const transformedTransaction = {
      id: t.id.toString(),
      title: t.description,
      amount: t.amount,
      category: "Other", // Default category since it's not in DB schema
      type: t.transaction_type,
      description: t.description,
      date: t.createdAt,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
    };

    return NextResponse.json(
      { transaction: transformedTransaction },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching transaction:", error);
    return NextResponse.json(
      { error: "Failed to fetch transaction" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentSessionUser = await currentUser();

    if (!currentSessionUser?.id) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const transactionData: TransactionFormData = await request.json();

    // Check if transaction exists and belongs to the user
    const existingTransaction = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.id, parseInt(params.id)),
          eq(transactions.userId, currentSessionUser.id)
        )
      )
      .limit(1);

    if (existingTransaction.length === 0) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 }
      );
    }

    const result = await db
      .update(transactions)
      .set({
        amount: transactionData.amount,
        description: transactionData.description,
        transaction_direction:
          transactionData.type === "income" ? "credit" : "debit",
        transaction_type: transactionData.type,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(transactions.id, parseInt(params.id)),
          eq(transactions.userId, currentSessionUser.id)
        )
      );

    return NextResponse.json(
      { message: "Transaction updated successfully", result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating transaction:", error);
    return NextResponse.json(
      { error: "Failed to update transaction" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentSessionUser = await currentUser();

    if (!currentSessionUser?.id) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    // Check if transaction exists and belongs to the user
    const existingTransaction = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.id, parseInt(params.id)),
          eq(transactions.userId, currentSessionUser.id)
        )
      )
      .limit(1);

    if (existingTransaction.length === 0) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 }
      );
    }

    const result = await db
      .delete(transactions)
      .where(
        and(
          eq(transactions.id, parseInt(params.id)),
          eq(transactions.userId, currentSessionUser.id)
        )
      );

    return NextResponse.json(
      { message: "Transaction deleted successfully", result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return NextResponse.json(
      { error: "Failed to delete transaction" },
      { status: 500 }
    );
  }
}
