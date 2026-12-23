"use client";

import { useFormStatus } from "react-dom";
import { signup } from "@/actions/auth";
import styles from "../login/page.module.css";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.submit} type="submit" disabled={pending}>
      {pending ? "Creating account…" : "Create account"}
      {!pending && <span aria-hidden="true">→</span>}
    </button>
  );
}

export function SignupForm({ error }: { error?: string }) {
  return (
    <form action={signup} className={styles.form}>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" placeholder="At least 8 characters" autoComplete="new-password" required />
      <SubmitButton />
    </form>
  );
}
