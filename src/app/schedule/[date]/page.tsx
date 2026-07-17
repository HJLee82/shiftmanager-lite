"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import DailySchedule from "@/components/schedule/DailySchedule";
import { mockShifts, mockEmployees, type Shift } from "@/lib/mockData";
import { loadSettings } from "@/lib/settingsStore";
import { fetchSchedules } from "@/lib/supabase";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDateInfo(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return {
    dayName: DAY_NAMES[date.getDay()],
    formatted: date.toLocaleString("default", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

function getPrevWeekSameDay(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  date.setDate(date.getDate() - 7);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function DailySchedulePage() {
  const params = useParams();
  const date = params.date as string;
  const { dayName, formatted } = getDateInfo(date);
  const settings = loadSettings();

  const storeClosure = settings.unavailableDates?.find((d) => d.date === date);
  const isStoreClosed = !!storeClosure;

  const [shifts, setShifts] = useState<Shift[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    async function loadSchedules() {
      try {
        const data = await fetchSchedules(date, date);
        setShifts(data.length > 0 ? data : mockShifts.filter((s) => s.date === date));
      } catch {
        setShifts(mockShifts.filter((s) => s.date === date));
      }
    }
    loadSchedules();
  }, [date]);

  const availableEmployees = mockEmployees.filter(
    (e) => e.availability.some((a) => a.day === dayName) &&
    !e.unavailableDates.includes(date)
  );
  const otherEmployees = mockEmployees.filter(
    (e) => !e.availability.some((a) => a.day === dayName) ||
    e.unavailableDates.includes(date)
  );
  const unavailableEmployees = mockEmployees.filter((e) =>
    e.unavailableDates.includes(date)
  );

  function handleCopyPrevWeek() {
    const prevDate = getPrevWeekSameDay(date);
    const prevShifts = shifts
      .filter((s) => s.date === prevDate)
      .map((s) => ({ ...s, id: Date.now().toString() + s.id, date }));
    setShifts((prev) => [
      ...prev.filter((s) => s.date !== date),
      ...prevShifts,
    ]);
  }

  function handleSaveEdit(
    shiftId: string,
    roleId: string,
    employeeId: string,
    _shiftSettingId: string,
    startTime?: string
  ) {
    setShifts((prev) =>
      prev.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: s.assignments.map((a) =>
                a.roleId === roleId
                  ? { ...a, employeeId, startTime: startTime || undefined }
                  : a
              ),
            }
          : s
      )
    );
  }

  function handleDelete(shiftId: string, roleId?: string) {
    if (!confirm("Remove this assignment?")) return;
    setShifts((prev) =>
      prev.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: s.assignments.filter((a) => a.roleId !== roleId),
            }
          : s
      )
    );
  }

  function handleAddEmployee(shiftId: string, employeeId: string, startTime?: string) {
    setShifts((prev) =>
      prev.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: [...s.assignments, { employeeId, startTime }],
            }
          : s
      )
    );
  }

  function handleAssignRole(shiftId: string, roleId: string, employeeId: string) {
    setShifts((prev) =>
      prev.map((s) =>
        s.id === shiftId
          ? {
              ...s,
              assignments: s.assignments.map((a) => {
                if (a.roleId === roleId && a.employeeId !== employeeId) {
                  return { ...a, roleId: undefined };
                }
                if (a.employeeId === employeeId && employeeId !== "") {
                  return { ...a, roleId };
                }
                return a;
              }),
            }
          : s
      )
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/schedule" className="text-sm text-gray-500 hover:text-gray-700">
            ← Back
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">{formatted}</h1>
        </div>
        <div className="flex gap-3">
          {!isStoreClosed && (
            <>
              <button
                onClick={handleCopyPrevWeek}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm"
              >
                Copy Previous Week
              </button>
              {isEditing ? (
                <button
                  onClick={() => setIsEditing(false)}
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
            </>
          )}
        </div>
      </div>

      {isStoreClosed && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-5 py-4 flex items-center gap-3">
          <span className="text-red-500 text-xl">🚫</span>
          <div>
            <p className="text-sm font-semibold text-red-600">Store Closed</p>
            <p className="text-xs text-red-400">Reason: {storeClosure.reason}</p>
          </div>
        </div>
      )}

      {!isStoreClosed && (
        <DailySchedule
          date={date}
          shifts={shifts}
          isEditing={isEditing}
          availableEmployees={availableEmployees}
          otherEmployees={otherEmployees}
          unavailableEmployees={unavailableEmployees}
          onSaveEdit={handleSaveEdit}
          onDelete={handleDelete}
          onAddEmployee={handleAddEmployee}
          onAssignRole={handleAssignRole}
        />
      )}
    </div>
  );
}