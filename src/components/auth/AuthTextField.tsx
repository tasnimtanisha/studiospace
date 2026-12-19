"use client";

import type { LucideIcon } from "lucide-react";

type AuthTextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon: LucideIcon;
  type?: "text" | "email";
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  requiredIndicator?: boolean;
};

export default function AuthTextField({
  id,
  label,
  value,
  onChange,
  icon: Icon,
  type = "text",
  placeholder,
  autoComplete,
  error,
  requiredIndicator = true,
}: AuthTextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {requiredIndicator ? (
          <>
            {" "}
            <span className="text-amber-500 dark:text-amber-400" aria-hidden="true">
              *
            </span>
          </>
        ) : null}
      </label>
      <div className="relative mt-2">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={[
            "w-full rounded-xl border bg-background py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20",
            error ? "border-red-400" : "border-border",
          ].join(" ")}
        />
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
