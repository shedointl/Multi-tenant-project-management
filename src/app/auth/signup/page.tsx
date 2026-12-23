import { Suspense } from "react";
import Link from "next/link";
import { SignupForm } from "./SignupForm";
import styles from "../login/page.module.css";

async function SignupContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className={styles.page}>
      <section className={styles.brandPanel}>
        <Link className={styles.brand} href="/"><span>W</span>Workrum</Link>
        <div className={styles.brandMessage}>
          <p>START TODAY</p>
          <h1>Give your team a place to move together.</h1>
          <span>Create an account and bring projects, tasks, and team ownership into one focused workspace.</span>
        </div>
      </section>
      <section className={styles.formPanel}>
        <Link className={styles.mobileBrand} href="/">Workrum</Link>
        <div className={styles.formWrap}>
          <p className={styles.eyebrow}>CREATE YOUR WORKSPACE</p>
          <h2>Create an account</h2>
          <p className={styles.subtitle}>Start organizing your team’s work.</p>
          <SignupForm error={error} />
          <p className={styles.signupPrompt}>Already have an account? <Link href="/auth/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}

export default function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<main className={styles.loading}>Loading…</main>}>
      <SignupContent searchParams={searchParams} />
    </Suspense>
  );
}
