import { notFound } from "next/navigation";
import { requireSession } from "./auth";
import { db } from "./db";

export async function getTenantContext(orgSlug: string) {
  const { user } = await requireSession();
  const membership = await db.membership.findFirst({
    where: { userId: user.id, organization: { slug: orgSlug } },
    include: { organization: true },
  });
  if (!membership) notFound();
  return { user, org: membership.organization, role: membership.role };
}
export type TenantContext = Awaited<ReturnType<typeof getTenantContext>>;