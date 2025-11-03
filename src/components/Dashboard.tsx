// src/components/Dashboard.tsx

import type { FC } from "react";

/* Smaller stat card to free space */
const StatCard: FC<{ label: string; value: string; sub?: string }> = ({
  label,
  value,
  sub,
}) => (
  <div className="rounded-2xl border bg-white p-3 shadow-sm">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="mt-1 text-xl font-semibold tracking-tight">{value}</div>
    {sub && <div className="mt-1 text-xs text-gray-400">{sub}</div>}
  </div>
);

/* Renamed table: Recent Items */
const Table: FC = () => (
  <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
    <div className="px-4 py-3 border-b font-medium">Recent Items</div>
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-4 py-2 text-left font-semibold">Item</th>
            <th className="px-4 py-2 text-left font-semibold">Vessel</th>
            <th className="px-4 py-2 text-left font-semibold">Status</th>
            <th className="px-4 py-2 text-left font-semibold">Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {[
            { id: "WO-1042", vessel: "CMA A", status: "Open", updated: "Today" },
            { id: "WO-1039", vessel: "APL B", status: "In Progress", updated: "Yesterday" },
            { id: "WO-1033", vessel: "CMA C", status: "Closed", updated: "2d ago" },
          ].map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-2">{r.id}</td>
              <td className="px-4 py-2">{r.vessel}</td>
              <td className="px-4 py-2">
                <span
                  className={
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs " +
                    (r.status === "Open"
                      ? "bg-blue-50 text-blue-700"
                      : r.status === "In Progress"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-emerald-50 text-emerald-700")
                  }
                >
                  ● {r.status}
                </span>
              </td>
              <td className="px-4 py-2 text-gray-500">{r.updated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* Quick Actions (Export CSV removed, renamed first action to New Item) */
const QuickActions: FC = () => (
  <div className="rounded-2xl border bg-white p-4 shadow-sm">
    <div className="font-medium">Quick Actions</div>
    <div className="mt-3 grid grid-cols-2 gap-3">
      {["New Item", "Add Item", "Return Seals"].map((a) => (
        <button
          key={a}
          className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 active:scale-[0.99]"
        >
          {a}
        </button>
      ))}
    </div>
  </div>
);

const Dashboard: FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Work Orders" value="18" sub="+3 since yesterday" />
        <StatCard label="Items Low in Stock" value="7" sub="> threshold" />
        <StatCard label="Pending RFQs" value="4" />
        <StatCard label="Damaged/Lost Seals" value="2" />
      </div>

      {/* Layout: main 3/4, side 1/4 on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Table />
        </div>
        <aside className="lg:col-span-1 space-y-6">
          <QuickActions />
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="font-medium">Announcements</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600 list-disc pl-5">
              <li>Seal series UX update scheduled for Friday.</li>
              <li>Inventory recount for CMA vessels next week.</li>
              <li>New planner accounts provisioning flow.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
