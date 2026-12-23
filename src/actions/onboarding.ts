"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export async function createOrganization(formData: FormData) {
  const { user } = await requireSession();
  const { name } = z.object({ name: z.string().min(2).max(60) })
    .parse(Object.fromEntries(formData));

  const slug = `${slugify(name) || "org"}-${Math.random().toString(36).slice(2, 6)}`;

  await db.organization.create({
    data: {
      name,
      slug,
      memberships: { create: { userId: user.id, role: "OWNER" } }, // one atomic write
    },
  });
  redirect(`/org/${slug}`);
}