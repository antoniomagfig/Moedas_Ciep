import React from "react";

export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={
        "rounded-2xl bg-white border border-gray-200 shadow-sm " +
        className
      }
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }) {
  return (
    <div className={"px-6 py-4 border-b border-gray-100 " + className} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = "", children, ...props }) {
  return (
    <h3 className={"text-lg font-semibold leading-none tracking-tight " + className} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={"px-6 py-4 " + className} {...props}>
      {children}
    </div>
  );
}
