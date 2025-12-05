import React from "react";

export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="relative z-50 w-full max-w-lg">
        {React.Children.map(children, (child) =>
          React.cloneElement(child, { onOpenChange })
        )}
      </div>
    </div>
  );
}

export function DialogContent({ className = "", children, onOpenChange, ...props }) {
  return (
    <div
      className={
        "rounded-2xl bg-white shadow-xl border border-gray-200 p-6 " +
        className
      }
      {...props}
    >
      {children}
    </div>
  );
}

export function DialogHeader({ className = "", children, ...props }) {
  return (
    <div className={"mb-4 " + className} {...props}>
      {children}
    </div>
  );
}

export function DialogTitle({ className = "", children, ...props }) {
  return (
    <h2 className={"text-xl font-semibold " + className} {...props}>
      {children}
    </h2>
  );
}
