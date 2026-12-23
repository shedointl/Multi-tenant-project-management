import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { db } from "./db";

export async function requireSession() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser(); // validates the token server-side
  if (!data.user) redirect("/login");

  // Lazily mirror the auth user into your own table
  const user = await db.user.upsert({
    where: { id: data.user.id },
    update: {},
    create: { id: data.user.id, email: data.user.email! },
  });
  return { user };
}