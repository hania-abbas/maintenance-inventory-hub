// src/components/Topbar.tsx
//change the smiley face into something else
import type { FC } from "react";

type Props = { onToggleSidebar: () => void };

const Topbar: FC<Props> = ({ onToggleSidebar }) => {
  return (
    <header className="h-16 border-b bg-white sticky top-0 z-20">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            className="lg:hidden rounded p-2 hover:bg-gray-100"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <div className="hidden lg:block text-sm text-gray-500">
            Maintenance Inventory Hub
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              className="w-48 sm:w-64 rounded-md border border-gray-300 bg-white py-2 pl-3 pr-8 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search items, WOs, vendors…"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
              ⌘K
            </span>
          </div>

          <button
            className="rounded-full h-9 w-9 flex items-center justify-center border hover:bg-gray-50"
            aria-label="User menu"
          >
            🙂 
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
