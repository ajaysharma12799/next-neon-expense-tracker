import {
  pgTable,
  serial,
  varchar,
  timestamp,
  pgEnum,
  integer,
} from "drizzle-orm/pg-core";

// Export the enums so they can be created first
export const transactionTypeEnum = pgEnum("transaction_type", [
  "expense",
  "income",
]);
export const transactionDirectionEnum = pgEnum("transaction_direction", [
  "debit",
  "credit",
]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  clerkUserId: varchar("clerk_user_id").notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.clerkUserId),
  amount: integer("amount").notNull(),
  transaction_direction: transactionDirectionEnum(
    "transaction_direction"
  ).notNull(),
  transaction_type: transactionTypeEnum("transaction_type").notNull(),
  description: varchar("description", { length: 500 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
