"use client";

import { useState } from "react";
import { type Role } from "@/lib/settingsStore";

type Props = {
  roles: Role[];
  onChange: (roles: Role[]) => void;
};

export default function RoleManagementSection({ roles, onChange }: Props) {
  const [newRole, setNewRole] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");

  function handleAddRole() {
    const trimmed = newRole.trim();
    if (!trimmed || roles.some((r) => r.name === trimmed)) return;
    const newId = `r${Date.now()}`;
    onChange([...roles, { id: newId, name: trimmed }]);
    setNewRole("");
  }

  function handleDeleteRole(id: string) {
    const role = roles.find((r) => r.id === id);
    if (!confirm(`Delete role "${role?.name}"?`)) return;
    onChange(roles.filter((r) => r.id !== id));
  }

  function handleRenameRole() {
    const trimmed = editingValue.trim();
    if (!trimmed || !editingId) return;
    onChange(roles.map((r) => (r.id === editingId ? { ...r, name: trimmed } : r)));
    setEditingId(null);
    setEditingValue("");
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
      <h2 className="text-lg font-semibold text-gray-700">Roles</h2>

      {/* Add Role */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddRole()}
          placeholder="New role name"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddRole}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
        >
          + Add
        </button>
      </div>

      {/* Role List */}
      <div className="space-y-2">
        {roles.map((role) => (
          <div key={role.id} className="flex items-center gap-2">
            {editingId === role.id ? (
              <>
                <input
                  type="text"
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleRenameRole()}
                  autoFocus
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleRenameRole}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                  {role.name}
                </span>
                <button
                  onClick={() => { setEditingId(role.id); setEditingValue(role.name); }}
                  className="text-gray-400 hover:text-blue-500 text-xs px-2"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDeleteRole(role.id)}
                  className="text-gray-400 hover:text-red-500 text-xs px-2"
                >
                  🗑️
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}