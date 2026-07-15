"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  loadSettings,
  DAYS_OF_WEEK,
  type StoreSettings,
  type DayOfWeek,
} from "@/lib/settingsStore";
import AvailabilitySection, { type Availability } from "@/components/employees/AvailabilitySection";
import UnavailabilitySection, { type UnavailableEntry } from "@/components/employees/UnavailabilitySection";
import ProfileAvatar from "@/components/employees/ProfileAvatar";
import { mockEmployees } from "@/lib/mockData";
import { fetchEmployees } from "@/lib/supabase";

export default function EmployeeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [isTrainee, setIsTrainee] = useState(false);
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [unavailability, setUnavailability] = useState<UnavailableEntry[]>([]);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loaded = loadSettings();
    setSettings(loaded);

    async function loadEmployee() {
      // Supabase에서 먼저 시도
      const dbEmployees = await fetchEmployees().catch(() => null);
      const dbEmp = dbEmployees?.find((e) => e.id === id);

      // mock에서 availability 가져오기
      const mockEmp = mockEmployees.find((e) => e.id === id);

      if (!dbEmp && !mockEmp) {
        setNotFound(true);
        return;
      }

      const empName = dbEmp?.name ?? mockEmp?.name ?? "";
      const empIsTrainee = dbEmp?.isTrainee ?? mockEmp?.isTrainee ?? false;

      setName(empName);
      setIsTrainee(empIsTrainee);
      setUnavailability(
        mockEmp?.unavailableDates.map((date) => ({
          date,
          allDay: true,
          fromShiftId: loaded.shifts[0]?.id ?? "",
          toShiftId: loaded.shifts[loaded.shifts.length - 1]?.id ?? "",
        })) ?? []
      );

      setAvailability(
        Object.fromEntries(
          DAYS_OF_WEEK.map((day) => {
            const avEntry = mockEmp?.availability.find((a) => a.day === day);
            return [
              day,
              {
                enabled: !!avEntry,
                allDay: avEntry?.allDay ?? false,
                shiftId: loaded.shifts[0]?.id ?? "",
              },
            ];
          })
        ) as Availability
      );
    }

    loadEmployee();
  }, [id]);

  function handleDayToggle(day: DayOfWeek) {
    setAvailability((prev) =>
      prev ? { ...prev, [day]: { ...prev[day], enabled: !prev[day].enabled } } : prev
    );
  }

  function handleAllDayToggle(day: DayOfWeek) {
    setAvailability((prev) =>
      prev ? { ...prev, [day]: { ...prev[day], allDay: !prev[day].allDay } } : prev
    );
  }

  function handleShiftSelect(day: DayOfWeek, shiftId: string) {
    setAvailability((prev) =>
      prev ? { ...prev, [day]: { ...prev[day], shiftId } } : prev
    );
  }

  function handleSave() {
    console.log({ name, isTrainee, availability, unavailability });
    setIsEditing(false);
  }

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this employee?")) return;
    router.push("/employees");
  }

  if (notFound) {
    return <p className="text-gray-400 text-sm">Employee not found.</p>;
  }

  if (!settings || !availability) {
    return <p className="text-gray-400 text-sm">Loading...</p>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/employees" className="text-sm text-gray-500 hover:text-gray-700">
          ← Back
        </Link>
        <div className="flex gap-3">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Employee Info */}
      <section className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Employee Info</h2>
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isTrainee}
                    onChange={(e) => setIsTrainee(e.target.checked)}
                    className="accent-yellow-500"
                  />
                  <span className="text-sm text-gray-600">Trainee</span>
                </div>
              </>
            ) : (
              <>
                <p className="text-lg font-semibold text-gray-800">{name}</p>
                {isTrainee && (
                  <span className="text-sm text-yellow-500 font-medium">Trainee</span>
                )}
              </>
            )}
          </div>
          <ProfileAvatar name={name} size="lg" />
        </div>
      </section>

      <AvailabilitySection
        settings={settings}
        availability={availability}
        isEditing={isEditing}
        onDayToggle={handleDayToggle}
        onAllDayToggle={handleAllDayToggle}
        onShiftSelect={handleShiftSelect}
      />

      <UnavailabilitySection
        settings={settings}
        unavailability={unavailability}
        isEditing={isEditing}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
        onDateToggle={(dateStr) => {
          setUnavailability((prev) => {
            if (prev.some((u) => u.date === dateStr)) {
              return prev.filter((u) => u.date !== dateStr);
            }
            return [
              ...prev,
              {
                date: dateStr,
                allDay: false,
                fromShiftId: settings?.shifts[0]?.id ?? "",
                toShiftId: settings?.shifts[settings.shifts.length - 1]?.id ?? "",
              },
            ];
          });
        }}
        onFromShiftChange={(date, shiftId) =>
          setUnavailability((prev) =>
            prev.map((u) => (u.date === date ? { ...u, fromShiftId: shiftId } : u))
          )
        }
        onToShiftChange={(date, shiftId) =>
          setUnavailability((prev) =>
            prev.map((u) => (u.date === date ? { ...u, toShiftId: shiftId } : u))
          )
        }
        onAllDayToggle={(date) =>
          setUnavailability((prev) =>
            prev.map((u) => (u.date === date ? { ...u, allDay: !u.allDay } : u))
          )
        }
      />
    </div>
  );
}