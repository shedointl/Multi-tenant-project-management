"use client";

import { useFormStatus } from "react-dom";
import { login } from "@/actions/auth";
import styles from "./page.module.css";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.submit} type="submit" disabled={pending}>
      {pending ? "Signing in…" : "Sign in"}
      {!pending && <span aria-hidden="true">→</span>}
    </button>
  );
}

export function LoginForm({ error }: { error?: string }) {
  return (
    <form action={login} className={styles.form}>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />

      <div className={styles.passwordLabel}>
        <label htmlFor="password">Password</label>
        <a href="#">Forgot password?</a>
      </div>
      <input id="password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" required />

      <label className={styles.remember}>
        <input type="checkbox" name="remember" />
        <span>Keep me signed in</span>
      </label>

      <SubmitButton />
    </form>
  );
}
