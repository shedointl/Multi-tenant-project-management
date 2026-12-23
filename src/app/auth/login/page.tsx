import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "./LoginForm";
import styles from "./page.module.css";

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className={styles.page}>
      <section className={styles.brandPanel}>
        <Link className={styles.brand} href="/">
          <span>W</span>
          Workrum
        </Link>
        <div className={styles.brandMessage}>
          <p>WELCOME BACK</p>
          <h1>Bring every team’s work into focus.</h1>
          <span>
            Plan projects, assign ownership, and keep your organization moving.
          </span>
        </div>
        <div className={styles.preview} aria-hidden="true">
          <div className={styles.previewBar}><i /><i /><i /></div>
          <div className={styles.previewBody}>
            <aside><b>Workrum</b><span>Overview</span><span>Projects</span></aside>
            <div>
              <small>ACTIVE PROJECT</small>
              <strong>Website launch</strong>
              <div className={styles.previewProgress}><i /></div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.formPanel}>
        <Link className={styles.mobileBrand} href="/">Workrum</Link>
        <div className={styles.formWrap}>
          <p className={styles.eyebrow}>NORTHSTAR STUDIO</p>
          <h2>Sign in to Workrum</h2>
          <p className={styles.subtitle}>Enter your details to access your workspace.</p>
          <LoginForm error={error} />
          <p className={styles.signupPrompt}>
            New to Workrum? <Link href="/auth/signup">Create an account</Link>
          </p>
        </div>
        <p className={styles.footer}>© 2026 Workrum. Secure team collaboration.</p>
      </section>
    </main>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<main className={styles.loading}>Loading…</main>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
