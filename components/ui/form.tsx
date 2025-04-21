import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {}

export function Form({ className, ...props }: FormProps) {
  return (
    <form className={cn("space-y-6", className)} {...props} />
  );
}

export interface FormFieldProps {
  name: string;
  label?: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ name, label, error, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}

export interface FormMessageProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "error" | "success";
}

export function FormMessage({ 
  children, 
  className,
  variant = "default"
}: FormMessageProps) {
  const variantClasses = {
    default: "text-muted-foreground",
    error: "text-destructive",
    success: "text-green-600",
  };

  return (
    <p className={cn(
      "text-sm mt-2", 
      variantClasses[variant],
      className
    )}>
      {children}
    </p>
  );
}
