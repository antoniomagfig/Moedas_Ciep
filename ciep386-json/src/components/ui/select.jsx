import React, { useState } from "react";

export function Select({ value, onValueChange, children }) {
  const [open, setOpen] = useState(false);
  const handleChange = (event) => {
    onValueChange && onValueChange(event.target.value);
    setOpen(false);
  };
  return (
    <select
      value={value}
      onChange={handleChange}
      className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      {children}
    </select>
  );
}

export function SelectTrigger({ className = "", children }) {
  return (
    <div className={"w-full " + className}>
      {children}
    </div>
  );
}

export function SelectValue({ placeholder }) {
  return <span className="text-gray-500">{placeholder}</span>;
}

export function SelectContent({ children }) {
  return <>{children}</>;
}

export function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}
