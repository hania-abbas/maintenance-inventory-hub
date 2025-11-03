// src/components/Sidebar.tsx

import type { FC } from "react";
import { NavLink} from "react-router-dom";


type Props = { open: boolean; onClose: () => void };

const nav = [
  { label: "Dashboard", key: "dashboard" },
  { label: "Items", key: "items" },
  { label: "Vendors", key: "vendors" },
  { label: "Reports", key: "reports" },
  { label: "Settings", key: "settings" },
];

const Sidebar: FC<Props> = ({ open, onClose }) => {
  return (
    <aside
      className={[
        "fixed z-30 inset-y-0 left-0 w-72 bg-white border-r border-gray-200",
        "transition-transform duration-200 ease-in-out",
        open ? "translate-x-0" : "-translate-x-full",
        "lg:translate-x-0 lg:static lg:inset-auto lg:h-auto lg:shadow-none",
      ].join(" ")}
      aria-label="Sidebar"
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white font-semibold">
            MI
          </span>
          <span className="font-semibold">Maintenance Hub</span>
        </div>
        <button
          className="lg:hidden rounded p-2 hover:bg-gray-100"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1">
        {nav.map((n) => (
          <NavLink
            key={n.key}
            to={`/${n.key}`}
            onClick={onClose}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100",
              ].join(" ")
            }
          >
            <span className="text-lg">•</span>
            {n.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t bg-white">
        <div className="text-xs text-gray-500">Logged in as Planner</div>
      </div>
    </aside>
  );
};

export default Sidebar;
