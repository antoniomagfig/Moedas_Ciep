import React from "react";

export function Progress({ value = 0, className = "" }) {
  return (
    <div className={"w-full h-2 rounded-full bg-gray-200 overflow-hidden " + className}>
      <div
        className="h-full bg-blue-500 rounded-full transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
