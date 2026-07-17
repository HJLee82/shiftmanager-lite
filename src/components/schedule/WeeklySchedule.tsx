"use client";

import { useState } from "react";
import Link from "next/link";
import ShiftCard from "@/components/schedule/ShiftCard";
import { type Shift, type Employee, mockEmployees } from "@/lib/mockData";
import { loadSettings } from "@/lib/settingsStore";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Props = {
  weekStart: Date;
  shifts: Shift[];
  inlineEdit?: boolean;
  onShiftsChange?: (shifts: Shift[]) => void;
  availableEmployeesByDate?: (dateStr: string) => Employee[];
  otherEmployeesByDate?: (dateStr: string) => Employee[];
};

function getWeekDates(startDate: Date): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    dates.push(date);
  }
  return dates;
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatHeader(date: Date): string {
  return date.toLocaleString("default", { weekday: "short", month: "numeric", day: "numeric" });
}

function getPrevWeekSameDay(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  date.setDate(date.getDate() - 7);
  return date.toISOString().split("T")[0];
}

export default function WeeklySchedule({
  weekStart,
  shifts,
  inlineEdit = false,
  onShiftsChange,
  availableEmployeesByDate,
  otherEmployeesByDate,
}: Props) {
  const settings = loadSettings();
  const allWeekDates = getWeekDates(weekStart);

  const openWeekDates = allWeekDates.filter((date) => {
    const dayName = DAY_NAMES[date.getDay()];
    return settings.storeHours[dayName as keyof typeof settings.storeHours]?.open;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editingShiftId, setEditingShiftId] = useState<string | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [selectedArrivalTime, setSelectedArrivalTime] = useState("");
  const [isCustomTime, setIsCustomTime] = useState(false);


  function handleDelete(shiftId: string, roleId: string | undefined, idx: number) {
    if (!confirm("Remove this assignment?")) return;
    onShiftsChange?.(
      shifts.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: s.assignments.filter((_, i) => i !== idx),
            }
          : s
      )
    );
  }

  function handleSaveEdit(shiftId: string, idx: number) {
    if (!selectedEmployeeId) return;
    onShiftsChange?.(
      shifts.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: s.assignments.map((a, i) =>
                i === idx
                  ? { ...a, employeeId: selectedEmployeeId, startTime: selectedArrivalTime || undefined }
                  : a
              ),
            }
          : s
      )
    );
    setEditingShiftId(null);
    setSelectedEmployeeId("");
    setSelectedArrivalTime("");
    setIsCustomTime(false);
  }

  function handleCopyPrevWeek() {
    const newShifts = [...shifts];
    allWeekDates.forEach((date) => {
      const dateStr = formatDate(date);
      const prevDate = getPrevWeekSameDay(dateStr);
      const prevDayShifts = shifts
        .filter((s) => s.date === prevDate)
        .map((s) => ({
          ...s,
          id: Date.now().toString() + Math.random(),
          date: dateStr,
        }));
      const filtered = newShifts.filter((s) => s.date !== dateStr);
      filtered.push(...prevDayShifts);
      newShifts.splice(0, newShifts.length, ...filtered);
    });
    onShiftsChange?.(newShifts);
  }

  function renderAssignment(
    shift: Shift,
    assignment: Shift["assignments"][number],
    type: "morning" | "night",
    availEmps: Employee[],
    otherEmps: Employee[],
    idx: number
  ) {
    const key = `${shift.id}-${assignment.roleId ?? "none"}-${idx}`;
    const employee = mockEmployees.find((e) => e.id === assignment.employeeId);
    const assignedEmployeeIds = shift.assignments
      .filter((a) => a.employeeId)
      .map((a) => a.employeeId as string);

    if (inlineEdit && isEditing && editingShiftId === key) {
      return (
        <div key={key} className="space-y-1 bg-gray-50 border border-gray-200 rounded-lg p-2">
          <select
            value={selectedEmployeeId}
            onChange={(e) => setSelectedEmployeeId(e.target.value)}
            className="w-full border border-gray-300 rounded px-1 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">— Available —</option>
            {availEmps.map((emp) => (
              <option
                key={emp.id}
                value={emp.id}
                disabled={assignedEmployeeIds.includes(emp.id) && emp.id !== assignment.employeeId}
              >
                {emp.name}{emp.isTrainee ? " [T]" : ""}
              </option>
            ))}
            <option disabled>— Others —</option>
            {otherEmps.map((emp) => (
              <option
                key={emp.id}
                value={emp.id}
                disabled={assignedEmployeeIds.includes(emp.id) && emp.id !== assignment.employeeId}
              >
                {emp.name}{emp.isTrainee ? " [T]" : ""}
              </option>
            ))}
          </select>

          <select
            value={isCustomTime ? "custom" : selectedArrivalTime}
            onChange={(e) => {
              if (e.target.value === "custom") {
                setIsCustomTime(true);
                setSelectedArrivalTime("");
              } else {
                setIsCustomTime(false);
                setSelectedArrivalTime(e.target.value);
              }
            }}
            className="w-full border border-gray-300 rounded px-1 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Default</option>
            {settings.shifts.map((s) => (
              <option key={s.id} value={s.start}>{s.start}</option>
            ))}
            <option value="custom">Custom...</option>
          </select>

          {isCustomTime && (
            <input
              type="text"
              placeholder="e.g. 3:45pm"
              value={selectedArrivalTime}
              onChange={(e) => setSelectedArrivalTime(e.target.value)}
              className="w-full border border-gray-300 rounded px-1 py-0.5 text-xs"
            />
          )}

          <div className="flex gap-1">
            <button
              onClick={() => handleSaveEdit(shift.id, idx)}
              disabled={!selectedEmployeeId}
              className="flex-1 px-1 py-0.5 bg-blue-600 text-white rounded text-xs disabled:opacity-50"
            >
              Save
            </button>
            <button
              onClick={() => { setEditingShiftId(null); setSelectedEmployeeId(""); setSelectedArrivalTime(""); setIsCustomTime(false); }}
              className="flex-1 px-1 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    }

    if (!employee) {
      return (
        <div key={key} className="flex items-center gap-1 bg-gray-50 border border-dashed border-gray-200 rounded px-2 py-1">
          <span className="text-xs text-gray-400">Unassigned</span>
          {inlineEdit && isEditing && (
            <button
              onClick={() => { setEditingShiftId(key); setSelectedEmployeeId(""); setSelectedArrivalTime(""); }}
              className="ml-auto text-xs text-blue-400 hover:text-blue-600"
            >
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
        onEdit={inlineEdit && isEditing ? () => {
          setEditingShiftId(key);
          setSelectedEmployeeId(assignment.employeeId ?? "");
          setSelectedArrivalTime(assignment.startTime ?? "");
          setIsCustomTime(false);
        } : undefined}
        onDelete={inlineEdit && isEditing ? () => handleDelete(shift.id, assignment.roleId, idx) : undefined}
      />
    );
  }

  return (
    <div className="space-y-3">
      {inlineEdit && (
        <div className="flex justify-end gap-3">
          <button
            onClick={handleCopyPrevWeek}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm"
          >
            Copy Previous Week
          </button>
          {isEditing ? (
            <button
              onClick={() => { setIsEditing(false); setEditingShiftId(null); }}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
            >
              Done
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
            >
              Edit
            </button>
          )}
        </div>
      )}

      <div
        className="-mx-4"
        suppressHydrationWarning
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${openWeekDates.length}, minmax(0, 1fr))`,
          gap: "8px",
        }}
      >
        {openWeekDates.map((date) => {
          const dateStr = formatDate(date);
          const isToday = formatDate(new Date()) === dateStr;
          const morningShifts = shifts.filter((s) => s.date === dateStr && s.startHour < 12);
          const nightShifts = shifts.filter((s) => s.date === dateStr && s.startHour >= 12);
          const closure = settings.unavailableDates?.find((d) => d.date === dateStr);
          const isStoreClosed = !!closure;
          const availEmps = availableEmployeesByDate?.(dateStr) ?? [];
          const otherEmps = otherEmployeesByDate?.(dateStr) ?? [];

          const dayCard = (
            <div className={`border rounded-xl p-2 flex flex-col gap-0 overflow-hidden ${
              isStoreClosed ? "bg-red-50 border-red-200" : "bg-white border-gray-200"
            }`}>
              <div className={`text-xs font-semibold text-center py-1 rounded-lg mb-1 ${
                isToday ? "bg-blue-600 text-white" : "text-gray-500"
              }`}>
                {formatHeader(date)}
              </div>

              {isStoreClosed ? (
                <div className="flex flex-col items-center justify-center py-6 space-y-1">
                  <span className="text-red-400 text-lg">🚫</span>
                  <p className="text-xs font-medium text-red-500">Store Closed</p>
                  <p className="text-xs text-red-300">{closure?.reason}</p>
                </div>
              ) : (
                <>
                  {/* Morning */}
                  <div className="border-t border-gray-100 pt-1 pb-2 space-y-1 min-h-16">
                    <p className="text-xs text-gray-300 font-medium mb-1">Morning</p>
                    {morningShifts.length > 0 ? (
                      morningShifts.map((shift) =>
                        shift.assignments.map((assignment, idx) =>
                          renderAssignment(shift, assignment, "morning", availEmps, otherEmps, idx)
                        )
                      )
                    ) : (
                      <p className="text-xs text-gray-200 text-center py-2">-</p>
                    )}
                  </div>

                  {/* Night */}
                  <div className="border-t border-gray-100 pt-1 pb-1 space-y-1 min-h-16">
                    <p className="text-xs text-gray-300 font-medium mb-1">Night</p>
                    {nightShifts.length > 0 ? (
                      nightShifts.map((shift) =>
                        shift.assignments.map((assignment, idx) =>
                          renderAssignment(shift, assignment, "night", availEmps, otherEmps, idx)
                        )
                      )
                    ) : (
                      <p className="text-xs text-gray-200 text-center py-2">-</p>
                    )}
                  </div>
                </>
              )}
            </div>
          );

          return inlineEdit ? (
            <div key={dateStr} style={{ minWidth: 0 }}>{dayCard}</div>
          ) : (
            <Link key={dateStr} href={`/schedule/${dateStr}`} className="hover:shadow-sm transition-shadow" style={{ minWidth: 0 }}>
              {dayCard}
            </Link>
          );
        })}
      </div>

    </div>
  );
}