import type { InputHTMLAttributes } from "react";

export function Input({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-[#16867a] ${className}`}
      {...props}
    />
  );
}
