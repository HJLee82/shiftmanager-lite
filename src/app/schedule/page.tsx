"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import WeeklySchedule from "@/components/schedule/WeeklySchedule";
import WeekNavigation from "@/components/schedule/WeekNavigation";
import ScheduleExportButton from "@/components/schedule/ScheduleExportButton";
import { mockShifts, getMondayOfWeek, formatWeekRange, formatDate, type Shift } from "@/lib/mockData";
import { fetchSchedules } from "@/lib/supabase";

export default function SchedulePage() {
  const [weekStart, setWeekStart] = useState(() => getMondayOfWeek(new Date()));
  const [shifts, setShifts] = useState<Shift[]>(mockShifts);
  const [isLoading, setIsLoading] = useState(false);
  const scheduleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadSchedules() {
      setIsLoading(true);
      try {
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        const data = await fetchSchedules(
          formatDate(weekStart),
          formatDate(weekEnd)
        );
        console.log("Supabase data:", data);
        console.log("Data length:", data.length);
        setShifts(data.length > 0 ? data : mockShifts);
      } catch (e) {
        console.log("Error:", e)
        setShifts(mockShifts);
      } finally {
        setIsLoading(false);
      }
    }
    loadSchedules();
  }, [weekStart]);

  function goToPrevWeek() {
    const prev = new Date(weekStart);
    prev.setDate(weekStart.getDate() - 7);
    setWeekStart(prev);
  }

  function goToNextWeek() {
    const next = new Date(weekStart);
    next.setDate(weekStart.getDate() + 7);
    setWeekStart(next);
  }

  function goToToday() {
    setWeekStart(getMondayOfWeek(new Date()));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Weekly Schedule</h1>
        <Link
          href="/schedule/monthly"
          className="px-5 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-500 text-lg font-medium"
        >
          Monthly View
        </Link>
      </div>

      <WeekNavigation
        weekRange={formatWeekRange(weekStart)}
        onPrev={goToPrevWeek}
        onNext={goToNextWeek}
        onToday={goToToday}
      />

      {/* 캡처 대상 영역 */}
      <div ref={scheduleRef}>
        {isLoading ? (
          <p className="text-sm text-gray-400 text-center py-8">Loading...</p>
        ) : (
          <WeeklySchedule weekStart={weekStart} shifts={shifts} />
        )}
      </div>

      {/* 하단 버튼 */}
      <ScheduleExportButton
        targetRef={scheduleRef}
        weekRange={formatWeekRange(weekStart)}
      />
    </div>
  );
}