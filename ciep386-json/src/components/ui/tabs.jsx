import React from "react";

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [internal, setInternal] = React.useState(defaultValue || value);
  const current = value ?? internal;
  const setValue = (v) => {
    setInternal(v);
    onValueChange && onValueChange(v);
  };

  return (
    <div data-tabs-value={current} data-set-value={setValue}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { tabsValue: current, setTabsValue: setValue })
      )}
    </div>
  );
}

export function TabsList({ className = "", children, tabsValue, setTabsValue }) {
  return (
    <div className={"inline-flex rounded-xl bg-gray-100 p-1 " + className}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { tabsValue, setTabsValue })
      )}
    </div>
  );
}

export function TabsTrigger({
  value,
  className = "",
  children,
  tabsValue,
  setTabsValue,
}) {
  const active = tabsValue === value;
  return (
    <button
      type="button"
      onClick={() => setTabsValue && setTabsValue(value)}
      className={
        "px-4 py-2 text-sm font-medium rounded-lg transition-colors " +
        (active
          ? "bg-white shadow text-gray-900 "
          : "text-gray-500 hover:text-gray-900 ") +
        className
      }
    >
      {children}
    </button>
  );
}
