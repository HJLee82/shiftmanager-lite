"use client";

import { useState } from "react";
import { type StoreUnavailableDate } from "@/lib/settingsStore";
import CalendarMonthNav from "@/components/CalendarMonthNav";

type Props = {
  unavailableDates: StoreUnavailableDate[];
  onChange: (dates: StoreUnavailableDate[]) => void;
};

function getDaysInMonth(year: number, month: number): Date[] {
  const days: Date[] = [];
  const date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
}

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export default function StoreUnavailabilitySection({ unavailableDates, onChange }: Props) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const [reason, setReason] = useState("");

  const todayStr = formatDate(today);

  function handleDateClick(dateStr: string) {
    const exists = unavailableDates.find((d) => d.date === dateStr);
    if (exists) {
      // 이미 있으면 제거
      onChange(unavailableDates.filter((d) => d.date !== dateStr));
    } else {
      // 없으면 추가
      onChange([...unavailableDates, { date: dateStr, reason: reason || "Closed" }]);
    }
  }

  function handleReasonChange(dateStr: string, newReason: string) {
    onChange(
      unavailableDates.map((d) =>
        d.date === dateStr ? { ...d, reason: newReason } : d
      )
    );
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
      <h2 className="text-lg font-semibold text-gray-700">Store Unavailability</h2>

      {/* Reason input */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          Reason (applied to newly selected dates)
        </label>
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Holiday, Vacation, Renovation"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Month Navigation */}
      <CalendarMonthNav
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
      />

      {/* Calendar header */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Calendar */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({
          length: new Date(currentMonth.year, currentMonth.month, 1).getDay(),
        }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {getDaysInMonth(currentMonth.year, currentMonth.month).map((date) => {
          const dateStr = formatDate(date);
          const isSelected = unavailableDates.some((d) => d.date === dateStr);
          const isToday = dateStr === todayStr;

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => handleDateClick(dateStr)}
              className={`rounded-full w-8 h-8 mx-auto text-sm flex items-center justify-center transition-colors
                ${isSelected ? "bg-red-500 text-white" : "hover:bg-gray-100 text-gray-700"}
                ${isToday && !isSelected ? "border border-blue-400 font-semibold" : ""}
              `}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Selected dates list */}
      {unavailableDates.length > 0 && (
        <div className="space-y-2 mt-2">
          <p className="text-xs font-medium text-gray-500">Closed Dates</p>
          {unavailableDates
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((entry) => (
              <div key={entry.date} className="flex items-center gap-3">
                <span className="text-sm text-gray-700 w-24">{entry.date}</span>
                <input
                  type="text"
                  value={entry.reason}
                  onChange={(e) => handleReasonChange(entry.date, e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => onChange(unavailableDates.filter((d) => d.date !== entry.date))}
                  className="text-red-400 hover:text-red-600 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}