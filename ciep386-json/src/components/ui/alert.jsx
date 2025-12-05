import React from "react";

export function Alert({ className = "", children, ...props }) {
  return (
    <div
      className={
        "w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2 " +
        className
      }
      {...props}
    >
      {children}
    </div>
  );
}

export function AlertDescription({ className = "", children, ...props }) {
  return (
    <div className={"text-sm " + className} {...props}>
      {children}
    </div>
  );
}
