import React from "react";

export function SidebarProvider({ children }) {
  return <div className="flex min-h-screen">{children}</div>;
}

export function Sidebar({ className = "", children }) {
  return (
    <aside
      className={
        "hidden md:flex md:flex-col md:w-72 bg-white " + className
      }
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ className = "", children }) {
  return (
    <div className={"px-4 py-4 " + className}>
      {children}
    </div>
  );
}

export function SidebarContent({ className = "", children }) {
  return (
    <div className={"flex-1 overflow-y-auto " + className}>{children}</div>
  );
}

export function SidebarFooter({ className = "", children }) {
  return (
    <div className={"px-4 py-4 " + className}>
      {children}
    </div>
  );
}

export function SidebarGroup({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

export function SidebarGroupContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

export function SidebarMenu({ className = "", children }) {
  return <nav className={className}>{children}</nav>;
}

export function SidebarMenuItem({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

export function SidebarMenuButton({ className = "", asChild, children }) {
  if (asChild) {
    return children;
  }
  return (
    <button
      className={
        "w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 " +
        className
      }
    >
      {children}
    </button>
  );
}

export function SidebarTrigger({ className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-lg border border-gray-200 px-3 py-2 text-sm " +
        className
      }
      {...props}
    >
      ☰
    </button>
  );
}
