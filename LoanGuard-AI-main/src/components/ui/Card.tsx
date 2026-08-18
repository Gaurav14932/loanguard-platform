import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  borderAccent?: "blue" | "emerald" | "amber" | "rose" | "none";
  children: React.ReactNode;
}

export function Card({
  hover = false,
  borderAccent = "none",
  className = "",
  children,
  ...props
}: CardProps) {
  const accentClasses = {
    none: "border-slate-200/80",
    blue: "border-l-4 border-l-blue-600 border-slate-200/80",
    emerald: "border-l-4 border-l-emerald-600 border-slate-200/80",
    amber: "border-l-4 border-l-amber-500 border-slate-200/80",
    rose: "border-l-4 border-l-rose-600 border-slate-200/80",
  }[borderAccent];

  return (
    <div
      className={`bg-white rounded-xl border ${accentClasses} shadow-card ${
        hover ? "transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`text-base font-semibold text-slate-900 tracking-tight flex items-center gap-2 ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-xs text-slate-500 mt-0.5 ${className}`} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-6 py-4 bg-slate-50/60 rounded-b-xl border-t border-slate-100 flex items-center justify-between gap-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
