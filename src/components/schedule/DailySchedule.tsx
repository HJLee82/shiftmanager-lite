"use client";

import { useState } from "react";
import ShiftCard from "@/components/schedule/ShiftCard";
import { type Shift, type Employee, mockEmployees } from "@/lib/mockData";
import { loadSettings } from "@/lib/settingsStore";

type Props = {
  date: string;
  shifts: Shift[];
  isEditing: boolean;
  availableEmployees: Employee[];
  otherEmployees: Employee[];
  unavailableEmployees: Employee[];
  onSaveEdit: (shiftId: string, roleId: string, employeeId: string, shiftSettingId: string, startTime?: string) => void;
  onDelete: (shiftId: string, roleId?: string) => void;
  onAddEmployee: (shiftId: string, employeeId: string, startTime?: string) => void;
  onAssignRole: (shiftId: string, roleId: string, employeeId: string) => void;
};

function AddEmployeeForm({
  availableEmployees,
  otherEmployees,
  assignedEmployeeIds,
  onAdd,
  onCancel,
}: {
  availableEmployees: Employee[];
  otherEmployees: Employee[];
  assignedEmployeeIds: string[];
  onAdd: (employeeId: string, startTime?: string) => void;
  onCancel: () => void;
}) {
  const settings = loadSettings();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [selectedStartTime, setSelectedStartTime] = useState("");
  const [isCustomTime, setIsCustomTime] = useState(false);

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2 mt-2">
      <select
        value={selectedEmployeeId}
        onChange={(e) => setSelectedEmployeeId(e.target.value)}
        className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">— Available —</option>
        {availableEmployees.map((emp) => (
          <option key={emp.id} value={emp.id} disabled={assignedEmployeeIds.includes(emp.id)}>
            {emp.name}{emp.isTrainee ? " [T]" : ""}{assignedEmployeeIds.includes(emp.id) ? " — assigned" : ""}
          </option>
        ))}
        <option disabled>— Others —</option>
        {otherEmployees.map((emp) => (
          <option key={emp.id} value={emp.id} disabled={assignedEmployeeIds.includes(emp.id)}>
            {emp.name}{emp.isTrainee ? " [T]" : ""}{assignedEmployeeIds.includes(emp.id) ? " — assigned" : ""}
          </option>
        ))}
      </select>

      <select
        value={isCustomTime ? "custom" : selectedStartTime}
        onChange={(e) => {
          if (e.target.value === "custom") {
            setIsCustomTime(true);
            setSelectedStartTime("");
          } else {
            setIsCustomTime(false);
            setSelectedStartTime(e.target.value);
          }
        }}
        className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Default (shift time)</option>
        {settings.shifts.map((s) => (
          <option key={s.id} value={s.start}>{s.name} ({s.start})</option>
        ))}
        <option value="custom">Custom...</option>
      </select>

      {isCustomTime && (
        <input
          type="text"
          placeholder="e.g. 3:45pm"
          value={selectedStartTime}
          onChange={(e) => setSelectedStartTime(e.target.value)}
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
        />
      )}

      <div className="flex gap-2">
        <button
          onClick={() => onAdd(selectedEmployeeId, selectedStartTime || undefined)}
          disabled={!selectedEmployeeId}
          className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          Add
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function RoleAssignSection({
  shiftId,
  assignments,
  onAssignRole,
}: {
  shiftId: string;
  assignments: Shift["assignments"];
  onAssignRole: (shiftId: string, roleId: string, employeeId: string) => void;
}) {
  const settings = loadSettings();

  // shift에 배정된 모든 직원
  const allShiftEmployees = assignments
    .filter((a) => a.employeeId)
    .map((a) => mockEmployees.find((e) => e.id === a.employeeId))
    .filter(Boolean) as Employee[];

  return (
    <div className="border-t border-gray-100 mt-3 pt-3">
      <p className="text-xs text-gray-400 mb-2">Role Assignment</p>
      <div className="flex flex-wrap gap-2">
        {settings.roles.map((role) => {
          const currentAssignment = assignments.find((a) => a.roleId === role.id);

          return (
            <div key={role.id} className="flex items-center gap-1">
              <span className="text-xs font-medium text-gray-500 w-16 truncate">{role.name}</span>
              <select
                value={currentAssignment?.employeeId ?? ""}
                onChange={(e) => onAssignRole(shiftId, role.id, e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Unassigned</option>
                {allShiftEmployees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InlineEditForm({
  currentEmployeeId,
  currentStartTime,
  availableEmployees,
  otherEmployees,
  unavailableEmployees,
  assignedEmployeeIds,
  onSave,
  onCancel,
}: {
  currentEmployeeId: string | null;
  currentStartTime?: string;
  availableEmployees: Employee[];
  otherEmployees: Employee[];
  unavailableEmployees: Employee[];
  assignedEmployeeIds: string[];
  onSave: (employeeId: string, startTime?: string) => void;
  onCancel: () => void;
}) {
  const settings = loadSettings();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(currentEmployeeId ?? "");
  const [selectedStartTime, setSelectedStartTime] = useState(currentStartTime ?? "");
  const [isCustomTime, setIsCustomTime] = useState(false);

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
      {/* Available */}
      <select
        value={availableEmployees.some((e) => e.id === selectedEmployeeId) ? selectedEmployeeId : ""}
        onChange={(e) => setSelectedEmployeeId(e.target.value)}
        className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">— Available —</option>
        {availableEmployees.map((emp) => (
          <option key={emp.id} value={emp.id} disabled={assignedEmployeeIds.includes(emp.id) && emp.id !== currentEmployeeId}>
            {emp.name}{emp.isTrainee ? " [T]" : ""}{assignedEmployeeIds.includes(emp.id) && emp.id !== currentEmployeeId ? " — assigned" : ""}
          </option>
        ))}
      </select>

      {/* Others */}
      <select
        value={otherEmployees.some((e) => e.id === selectedEmployeeId) ? selectedEmployeeId : ""}
        onChange={(e) => setSelectedEmployeeId(e.target.value)}
        className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">— Others —</option>
        {otherEmployees.map((emp) => (
          <option key={emp.id} value={emp.id} disabled={assignedEmployeeIds.includes(emp.id) && emp.id !== currentEmployeeId}>
            {emp.name}{emp.isTrainee ? " [T]" : ""}{assignedEmployeeIds.includes(emp.id) && emp.id !== currentEmployeeId ? " — assigned" : ""}
          </option>
        ))}
      </select>

      {/* Arrival time */}
      <select
        value={isCustomTime ? "custom" : selectedStartTime}
        onChange={(e) => {
          if (e.target.value === "custom") { setIsCustomTime(true); setSelectedStartTime(""); }
          else { setIsCustomTime(false); setSelectedStartTime(e.target.value); }
        }}
        className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Default (shift time)</option>
        {settings.shifts.map((s) => (
          <option key={s.id} value={s.start}>{s.name} ({s.start})</option>
        ))}
        <option value="custom">Custom...</option>
      </select>

      {isCustomTime && (
        <input
          type="text"
          placeholder="e.g. 3:45pm"
          value={selectedStartTime}
          onChange={(e) => setSelectedStartTime(e.target.value)}
          className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
        />
      )}

      {unavailableEmployees.length > 0 && (
        <div className="bg-red-50 border border-red-100 rounded p-2">
          <p className="text-xs font-medium text-red-500 mb-1">Unavailable</p>
          {unavailableEmployees.map((emp) => (
            <p key={emp.id} className="text-xs text-red-400">{emp.name}</p>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => onSave(selectedEmployeeId, selectedStartTime || undefined)}
          disabled={!selectedEmployeeId}
          className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 disabled:opacity-50"
        >
          Save
        </button>
        <button onClick={onCancel} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-xs hover:bg-gray-200">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function DailySchedule({
  date,
  shifts,
  isEditing,
  availableEmployees,
  otherEmployees,
  unavailableEmployees,
  onSaveEdit,
  onDelete,
  onAddEmployee,
  onAssignRole,
}: Props) {
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [showAddFormShiftId, setShowAddFormShiftId] = useState<string | null>(null);

  const morningShifts = shifts.filter((s) => s.date === date && s.startHour < 12);
  const nightShifts = shifts.filter((s) => s.date === date && s.startHour >= 12);

  function renderShiftSection(shiftList: Shift[], type: "morning" | "night") {
    if (shiftList.length === 0) {
      return <p className="text-sm text-gray-300">No shifts</p>;
    }

    return shiftList.map((shift) => {
      const assignedEmployeeIds = shift.assignments
        .filter((a) => a.employeeId)
        .map((a) => a.employeeId as string);

      return (
        <div key={shift.id}>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400">{shift.time}</p>
            {isEditing && (
              <button
                onClick={() => setShowAddFormShiftId(
                  showAddFormShiftId === shift.id ? null : shift.id
                )}
                className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
              >
                + Add
              </button>
            )}
          </div>

          {/* Add Employee Form */}
          {isEditing && showAddFormShiftId === shift.id && (
            <AddEmployeeForm
              availableEmployees={availableEmployees}
              otherEmployees={otherEmployees}
              assignedEmployeeIds={assignedEmployeeIds}
              onAdd={(employeeId, startTime) => {
                onAddEmployee(shift.id, employeeId, startTime);
                setShowAddFormShiftId(null);
              }}
              onCancel={() => setShowAddFormShiftId(null)}
            />
          )}

          {/* Shift Cards */}
          <div className="space-y-2">
            {shift.assignments.map((assignment, idx) => {
              const key = `${shift.id}-${assignment.roleId ?? "none"}-${idx}`;
              const employee = mockEmployees.find((e) => e.id === assignment.employeeId);

              if (isEditing && editingKey === key) {
                return (
                  <InlineEditForm
                    key={key}
                    currentEmployeeId={assignment.employeeId}
                    currentStartTime={assignment.startTime}
                    availableEmployees={availableEmployees}
                    otherEmployees={otherEmployees}
                    unavailableEmployees={unavailableEmployees}
                    assignedEmployeeIds={assignedEmployeeIds}
                    onSave={(employeeId, startTime) => {
                      onSaveEdit(shift.id, assignment.roleId ?? "", employeeId, "", startTime);
                      setEditingKey(null);
                    }}
                    onCancel={() => setEditingKey(null)}
                  />
                );
              }

              if (!employee) {
                return (
                  <div key={key} className="flex items-center gap-2 bg-gray-50 border border-dashed border-gray-200 rounded-lg px-3 py-2">
                    <span className="text-xs text-gray-400">Unassigned</span>
                    {isEditing && (
                      <button onClick={() => setEditingKey(key)} className="ml-auto text-xs text-blue-400 hover:text-blue-600">
                        + Assign
                      </button>
                    )}
                  </div>
                );
              }

              return (
                <ShiftCard
                  key={key}
                  employeeName={employee.name}
                  type={type}
                  roleId={assignment.roleId}
                  isTrainee={employee.isTrainee}
                  startTime={assignment.startTime}
                  isEditing={isEditing}
                  onEdit={isEditing ? () => setEditingKey(key) : undefined}
                  onDelete={isEditing ? () => onDelete(shift.id, assignment.roleId) : undefined}
                />
              );
            })}
          </div>

          {/* Role Assignment Section */}
          {isEditing && (
            <RoleAssignSection
              shiftId={shift.id}
              assignments={shift.assignments}
              onAssignRole={onAssignRole}
            />
          )}
        </div>
      );
    });
  }

  return (
    <div className="space-y-4">
      <section className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-semibold text-gray-700">Morning</h2>
        {renderShiftSection(morningShifts, "morning")}
      </section>

      <section className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-semibold text-gray-700">Night</h2>
        {renderShiftSection(nightShifts, "night")}
      </section>
    </div>
  );
}