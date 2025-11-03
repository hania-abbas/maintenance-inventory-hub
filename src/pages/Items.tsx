//src/pages/Items.tsx

import { useMemo, useState } from "react";
//import { useAppStore } from "@/state/AppStore";
//import { Badge } from "@/components/ui/badge";

type Item = {
  id: string;
  name: string;
  sku: string;
  category: string;
  status: "In Stock" | "Low" | "Out";
  qty: number;
  updated: string; // ISO or human string
};

// ⚠️ placeholder data — replace with API data later
const SEED: Item[] = [
  { id: "ITM-1001", name: "Seal Series A-100", sku: "SEA-A-100", category: "Seals", status: "In Stock", qty: 320, updated: "Today" },
  { id: "ITM-1002", name: "Seal Series A-200", sku: "SEA-A-200", category: "Seals", status: "Low", qty: 14, updated: "Today" },
  { id: "ITM-1003", name: "Bolt M8x40", sku: "BLT-M8-40", category: "Hardware", status: "In Stock", qty: 900, updated: "Yesterday" },
  { id: "ITM-1004", name: "Washer M8", sku: "WSH-M8", category: "Hardware", status: "In Stock", qty: 1200, updated: "2d ago" },
  { id: "ITM-1005", name: "Tamper Tag Red", sku: "TAG-RED", category: "Tags", status: "Out", qty: 0, updated: "2d ago" },
  { id: "ITM-1006", name: "Tamper Tag Blue", sku: "TAG-BLU", category: "Tags", status: "Low", qty: 9, updated: "3d ago" },
];

const STATUS = ["All", "In Stock", "Low", "Out"] as const;

export default function Items() {
  // ui state
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUS)[number]>("All");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "qty" | "updated">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // derive category list from data
  const categories = useMemo(() => ["All", ...Array.from(new Set(SEED.map(i => i.category)))], []);
  
  // filter + sort
  const rows = useMemo(() => {
    let data = SEED;

    // search
    const q = query.trim().toLowerCase();
    if (q) {
      data = data.filter(i =>
        [i.name, i.sku, i.id, i.category].some(f => f.toLowerCase().includes(q))
      );
    }

    // status filter
    if (status !== "All") {
      data = data.filter(i => i.status === status);
    }

    // category filter
    if (category !== "All") {
      data = data.filter(i => i.category === category);
    }

    // sort
    data = [...data].sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortBy === "name") return a.name.localeCompare(b.name) * dir;
      if (sortBy === "qty") return (a.qty - b.qty) * dir;
      // naive updated sort (string) — swap to Date when you use real timestamps
      return a.updated.localeCompare(b.updated) * dir;
    });

    return data;
  }, [query, status, category, sortBy, sortDir]);

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Items</h1>
        <button className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50">
          + New Item
        </button>
      </div>

      {/* toolbar */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Search
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, SKU, ID, category…"
              className="w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {STATUS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* sort controls */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-gray-500">Sort by</span>
          <div className="flex items-center gap-1">
            {(["name","qty","updated"] as const).map(k => (
              <button
                key={k}
                onClick={() => setSortBy(k)}
                className={[
                  "rounded-md px-2 py-1 text-xs border",
                  sortBy === k ? "bg-gray-900 text-white" : "hover:bg-gray-50"
                ].join(" ")}
              >
                {k}
              </button>
            ))}
          </div>
          <button
            onClick={() => setSortDir(d => d === "asc" ? "desc" : "asc")}
            className="rounded-md px-2 py-1 text-xs border hover:bg-gray-50"
            aria-label="Toggle sort direction"
            title="Toggle sort direction"
          >
            {sortDir === "asc" ? "↑" : "↓"}
          </button>
          <span className="ml-auto text-xs text-gray-500">
            {rows.length} result{rows.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* table */}
      <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b font-medium">Inventory</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">Item</th>
                <th className="px-4 py-2 text-left font-semibold">SKU</th>
                <th className="px-4 py-2 text-left font-semibold">Category</th>
                <th className="px-4 py-2 text-left font-semibold">Qty</th>
                <th className="px-4 py-2 text-left font-semibold">Status</th>
                <th className="px-4 py-2 text-left font-semibold">Updated</th>
                <th className="px-4 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            {rows.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-gray-500">
                    No items match your filters.
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className="divide-y">
                {rows.map((i) => (
                  <tr key={i.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{i.name}</td>
                    <td className="px-4 py-2">{i.sku}</td>
                    <td className="px-4 py-2">{i.category}</td>
                    <td className="px-4 py-2">{i.qty}</td>
                    <td className="px-4 py-2">
                      <span
                        className={
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs " +
                          (i.status === "In Stock"
                            ? "bg-emerald-50 text-emerald-700"
                            : i.status === "Low"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-rose-50 text-rose-700")
                        }
                      >
                        ● {i.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-gray-500">{i.updated}</td>
                    <td className="px-4 py-2 text-right">
                      <div className="inline-flex gap-2">
                        <button className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50">Edit</button>
                        <button className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
