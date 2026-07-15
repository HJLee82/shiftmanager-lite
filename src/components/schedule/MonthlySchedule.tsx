import Link from "next/link";
import { type Shift, formatDate, mockEmployees } from "@/lib/mockData";
import { loadSettings } from "@/lib/settingsStore";

type Props = {
  year: number;
  month: number;
  shifts: Shift[];
  onDateClick?: (dateStr: string) => void;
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

export default function MonthlySchedule({ year, month, shifts, onDateClick }: Props) {
  const days = getDaysInMonth(year, month);
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const todayStr = formatDate(new Date());
  const settings = loadSettings();

  return (
    <div>
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-1 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="text-xs font-medium text-gray-400 py-1">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {days.map((date) => {
          const dateStr = formatDate(date);
          const isToday = dateStr === todayStr;
          const dayShifts = shifts.filter((s) => s.date === dateStr);
          const closure = settings.unavailableDates?.find((d) => d.date === dateStr);
          const isStoreClosed = !!closure;

          // 해당 날짜 배정된 직원 목록 (최대 2명만 표시)
          const assignedEmployees = dayShifts.flatMap((shift) =>
            shift.assignments
              .filter((a) => a.employeeId)
              .map((a) => {
                const emp = mockEmployees.find((e) => e.id === a.employeeId);
                return { emp, startHour: shift.startHour };
              })
              .filter((a) => a.emp !== undefined)
          );

          const content = (
            <>
              <div className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full ${
                isToday ? "bg-blue-600 text-white" : "text-gray-500"
              }`}>
                {date.getDate()}
              </div>

              {isStoreClosed ? (
                <div className="flex flex-col items-center mt-1 space-y-0.5">
                  <span className="text-red-400 text-xs">🚫</span>
                  <p className="text-xs text-red-400 truncate w-full text-center">{closure.reason}</p>
                </div>
              ) : (
                <>
                  {assignedEmployees.slice(0, 2).map(({ emp, startHour }, idx) => (
                    <div
                      key={idx}
                      className={`text-xs rounded px-1 py-0.5 truncate ${
                        startHour < 12
                          ? "bg-blue-50 text-blue-600"
                          : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      {emp!.name.split(" ")[0]}
                    </div>
                  ))}
                  {assignedEmployees.length > 2 && (
                    <p className="text-xs text-gray-400">+{assignedEmployees.length - 2} more</p>
                  )}
                </>
              )}
            </>
          );

          return onDateClick ? (
            <button
              key={dateStr}
              onClick={() => onDateClick(dateStr)}
              className={`min-h-20 border rounded-lg p-1.5 hover:shadow-sm transition-shadow flex flex-col gap-1 text-left w-full ${
                isStoreClosed ? "bg-red-50 border-red-200" : "bg-white border-gray-200"
              }`}
            >
              {content}
            </button>
          ) : (
            <Link
              key={dateStr}
              href={`/schedule/${dateStr}`}
              className={`min-h-20 border rounded-lg p-1.5 hover:shadow-sm transition-shadow flex flex-col gap-1 ${
                isStoreClosed ? "bg-red-50 border-red-200" : "bg-white border-gray-200"
              }`}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}