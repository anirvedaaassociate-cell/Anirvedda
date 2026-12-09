import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const controlStyles =
  "w-full rounded-sm border border-light-sage bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-green/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

export function FieldWrapper({ label, htmlFor, required, error, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-primary-dark">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function InputField({ label, error, required, id, className, ...props }: InputFieldProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} required={required} error={error}>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(controlStyles, error && "border-red-400", className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function TextareaField({ label, error, required, id, className, ...props }: TextareaFieldProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} required={required} error={error}>
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(controlStyles, "min-h-[140px] resize-y", error && "border-red-400", className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: readonly string[];
  placeholder?: string;
}

export function SelectField({ label, error, required, id, options, placeholder, className, ...props }: SelectFieldProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} required={required} error={error}>
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(controlStyles, "appearance-none", error && "border-red-400", className)}
        {...props}
      >
        <option value="" disabled>
          {placeholder ?? "Select an option"}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
