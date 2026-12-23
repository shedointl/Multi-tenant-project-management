import type { ButtonHTMLAttributes } from "react";

export function Button({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-md bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
