import Link from "next/link";
import { Suspense } from "react";
import { login } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="min-h-screen grid place-items-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader><CardTitle>Log in</CardTitle></CardHeader>
        <CardContent>
          <form action={login} className="space-y-3">
            <Input name="email" type="email" placeholder="Email" required />
            <Input name="password" type="password" placeholder="Password" required />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" className="w-full">Log in</Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            No account? <Link href="/signup" className="underline">Sign up</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen grid place-items-center p-4">Loading…</main>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}