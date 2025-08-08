import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

export const checkUser = async () => {
  // Get the current session user
  const currentSessionUser = await currentUser();

  if (!currentSessionUser) {
    throw new Error("User not authenticated");
  }

  // Check if the user exists in the database
  const user = await db
    .select()
    .from(users)
    .where(eq(users.clerkUserId, currentSessionUser.id));

  if (!user || user.length === 0) {
    // Save user in db
    await db.insert(users).values({
      clerkUserId: currentSessionUser.id,
      email: currentSessionUser.emailAddresses[0]?.emailAddress || "",
      name: currentSessionUser.fullName || "",
    });
  }

  return user;
};
