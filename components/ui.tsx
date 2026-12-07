import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "border border-transparent bg-primary text-[#171a22] shadow-sm hover:bg-primary-400 active:bg-primary-600 disabled:bg-[#f5c5bb] disabled:text-white",
  secondary:
    "border border-[#f2b5a8] bg-white text-[#dc553d] hover:bg-[#fff5f2] active:bg-[#ffebe5] disabled:border-[#eee9e7] disabled:text-[#c8c4c2]",
  ghost:
    "border border-transparent bg-transparent text-[#5c606b] hover:bg-[#f5f2f1] active:bg-[#eeeae8] disabled:text-[#c8c4c2]",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "min-h-8 rounded-md px-3 text-xs",
  md: "min-h-10 rounded-lg px-4 text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
      {...props}
    />
  );
}

type IconButtonVariant = "default" | "primary" | "muted";

const iconButtonVariants: Record<IconButtonVariant, string> = {
  default:
    "border-[#f2b5a8] bg-white text-primary hover:bg-primary-100 disabled:border-border disabled:bg-surface-subtle disabled:text-muted-foreground",
  primary:
    "border-transparent bg-primary text-[#171a22] hover:bg-primary-400 disabled:border-transparent disabled:bg-[#f5c5bb] disabled:text-white",
  muted:
    "border-transparent bg-surface-subtle text-neutral-700 hover:bg-[#eeeae8] disabled:bg-surface-subtle disabled:text-muted-foreground",
};

export function IconButton({
  variant = "default",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: IconButtonVariant;
}) {
  return (
    <button
      className={`inline-flex size-9 items-center justify-center rounded-lg border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${iconButtonVariants[variant]} ${className}`}
      {...props}
    />
  );
}

export function Card({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-border bg-white shadow-sm ${className}`}
      {...props}
    />
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function Input({ label, hint, id, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={inputId} className="text-xs font-medium text-neutral-700">
        {label}
      </label>
      <input
        id={inputId}
        aria-describedby={hintId}
        className={`h-10 w-full rounded-lg border border-[#dedbd9] bg-white px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground hover:border-[#c9c4c1] focus:border-primary focus:ring-3 focus:ring-[#f2684d]/12 disabled:bg-surface-subtle disabled:text-muted-foreground ${className}`}
        {...props}
      />
      {hint && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
  children: ReactNode;
};

export function Select({
  label,
  hint,
  id,
  className = "",
  children,
  ...props
}: SelectProps) {
  const selectId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  const hintId = hint ? `${selectId}-hint` : undefined;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={selectId} className="text-xs font-medium text-neutral-700">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-describedby={hintId}
          className={`h-10 w-full appearance-none rounded-lg border border-[#dedbd9] bg-white px-3 pr-9 text-sm text-foreground outline-none transition hover:border-[#c9c4c1] focus:border-primary focus:ring-3 focus:ring-[#f2684d]/12 disabled:bg-surface-subtle disabled:text-muted-foreground ${className}`}
          {...props}
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        >
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {hint && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

type TagProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "coral" | "green" | "purple" | "neutral";
  onRemove?: () => void;
};

const tagTones: Record<NonNullable<TagProps["tone"]>, string> = {
  coral: "bg-[#fff0ec] text-[#c9523c]",
  green: "bg-[#eaf7ef] text-[#278553]",
  purple: "bg-[#f1ebff] text-[#7549c8]",
  neutral: "bg-[#f1f2f4] text-[#656b76]",
};

export function Tag({
  tone = "coral",
  onRemove,
  className = "",
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium ${tagTones[tone]} ${className}`}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${typeof children === "string" ? children : "tag"}`}
          onClick={onRemove}
          className="rounded-sm opacity-65 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-current"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            className="size-3"
          >
            <path
              d="m3 3 6 6m0-6L3 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

type AlertProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  tone?: "success" | "warning" | "error" | "info";
  children: ReactNode;
};

const alertTones: Record<
  NonNullable<AlertProps["tone"]>,
  { wrapper: string; icon: string; symbol: string }
> = {
  success: {
    wrapper: "border-[#c9e8d4] bg-[#f2faf5] text-[#277d4e]",
    icon: "bg-[#2eaa68] text-white",
    symbol: "✓",
  },
  warning: {
    wrapper: "border-[#f2dfb6] bg-[#fffaf0] text-[#8d6417]",
    icon: "bg-[#e8a01c] text-white",
    symbol: "!",
  },
  error: {
    wrapper: "border-[#f1caca] bg-[#fff5f5] text-[#ad3d3d]",
    icon: "bg-[#df4a4a] text-white",
    symbol: "!",
  },
  info: {
    wrapper: "border-[#c9daf5] bg-[#f4f8ff] text-[#346bb5]",
    icon: "bg-[#4285e9] text-white",
    symbol: "i",
  },
};

export function Alert({
  title,
  tone = "success",
  className = "",
  children,
  ...props
}: AlertProps) {
  const colors = alertTones[tone];

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-lg border px-3.5 py-3 ${colors.wrapper} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${colors.icon}`}
      >
        {colors.symbol}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-neutral-900">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-neutral-700">{children}</p>
      </div>
    </div>
  );
}
