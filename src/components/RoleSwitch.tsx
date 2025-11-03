// src/components/RoleSwitch.tsx

import { useAppStore, type Role } from "@/state/AppStore";

export default function RoleSwitch() {
  const { session, setSession } = useAppStore();
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 hidden sm:inline">Role:</span>
      <select
        value={session.role}
        onChange={(e) => setSession({ ...session, role: e.target.value as Role })}
        className="rounded-md border px-2 py-1 text-sm"
      >
        <option value="Viewer">Viewer</option>
        <option value="Partner">Partner</option>
        <option value="Admin">Admin</option>
      </select>
    </div>
  );
}
