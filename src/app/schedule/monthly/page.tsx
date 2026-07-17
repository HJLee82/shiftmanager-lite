"use client";

import { useState, useEffect } from "react";
import MonthlySchedule from "@/components/schedule/MonthlySchedule";
import WeeklySchedule from "@/components/schedule/WeeklySchedule";
import { mockShifts, mockEmployees, getMondayOfWeek, type Shift } from "@/lib/mockData";
import { fetchSchedules } from "@/lib/supabase";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function MonthlySchedulePage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const [selectedWeekStart, setSelectedWeekStart] = useState<Date | null>(null);
  const [shifts, setShifts] = useState<Shift[]>(mockShifts);
  const [weekShifts, setWeekShifts] = useState<Shift[]>([]);

  const monthLabel = new Date(currentMonth.year, currentMonth.month).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  // 월별 데이터 fetch
  useEffect(() => {
    async function loadMonthSchedules() {
      const startDate = formatLocalDate(new Date(currentMonth.year, currentMonth.month, 1));
      const endDate = formatLocalDate(new Date(currentMonth.year, currentMonth.month + 1, 0));
      try {
        const data = await fetchSchedules(startDate, endDate);
        setShifts(data.length > 0 ? data : mockShifts);
      } catch {
        setShifts(mockShifts);
      }
    }
    loadMonthSchedules();
  }, [currentMonth]);

  // 주별 데이터 fetch
  useEffect(() => {
    if (!selectedWeekStart) return;
    async function loadWeekSchedules() {
      const weekEnd = new Date(selectedWeekStart!);
      weekEnd.setDate(selectedWeekStart!.getDate() + 6);
      try {
        const data = await fetchSchedules(
          formatLocalDate(selectedWeekStart!),
          formatLocalDate(weekEnd)
        );
        setWeekShifts(data.length > 0 ? data : mockShifts);
      } catch {
        setWeekShifts(mockShifts);
      }
    }
    loadWeekSchedules();
  }, [selectedWeekStart]);

  function handleDateClick(dateStr: string) {
    const date = new Date(dateStr + "T00:00:00");
    setSelectedWeekStart(getMondayOfWeek(date));
  }

  function getAvailableEmployees(dateStr: string) {
    const dayName = DAY_NAMES[new Date(dateStr + "T00:00:00").getDay()];
    return mockEmployees.filter(
      (e) => e.availability.some((a) => a.day === dayName) && !e.unavailableDates.includes(dateStr)
    );
  }

  function getOtherEmployees(dateStr: string) {
    const dayName = DAY_NAMES[new Date(dateStr + "T00:00:00").getDay()];
    return mockEmployees.filter(
      (e) => !e.availability.some((a) => a.day === dayName) || e.unavailableDates.includes(dateStr)
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{monthLabel}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            const d = new Date(currentMonth.year, currentMonth.month - 1);
            setCurrentMonth({ year: d.getFullYear(), month: d.getMonth() });
          }}
          className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
        >
          ←
        </button>
        <span className="text-sm font-medium text-gray-700">{monthLabel}</span>
        <button
          onClick={() => {
            const d = new Date(currentMonth.year, currentMonth.month + 1);
            setCurrentMonth({ year: d.getFullYear(), month: d.getMonth() });
          }}
          className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
        >
          →
        </button>
      </div>

      <MonthlySchedule
        year={currentMonth.year}
        month={currentMonth.month}
        shifts={shifts}
        onDateClick={handleDateClick}
      />

      {selectedWeekStart && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-700">
            Week of {selectedWeekStart.toLocaleString("default", { month: "long", day: "numeric" })}
          </h2>
          <WeeklySchedule
            weekStart={selectedWeekStart}
            shifts={weekShifts}
            inlineEdit={true}
            onShiftsChange={setWeekShifts}
            availableEmployeesByDate={getAvailableEmployees}
            otherEmployeesByDate={getOtherEmployees}
          />
        </div>
      )}
    </div>
  );
}