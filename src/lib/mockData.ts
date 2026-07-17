export type AvailabilityEntry = {
  day: string;
  allDay: boolean;
  startHour?: number;
  endType?: "break" | "closing";
};


export type Shift = {
  id: string;
  date: string;
  time: string;
  startHour: number;
  assignments: ShiftAssignment[];
};

export type Employee = {
  id: string;
  name: string;
  isTrainee: boolean;
  availability: AvailabilityEntry[];
  unavailableDates: string[];
};

export type ShiftAssignment = {
  roleId?: string;
  employeeId: string | null;
  startTime?: string;
};

export const mockEmployees: Employee[] = [
  {
    id: "00000000-0000-0000-0000-000000000001", name: "Taeyoon", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Thu", allDay: false, startHour: 10.5, endType: "break" },
      { day: "Fri", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000002", name: "Somi", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000003", name: "Taewon", isTrainee: false,
    availability: [
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sun", allDay: false, startHour: 16, endType: "closing" },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000004", name: "Sarang", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sat", allDay: true },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000005", name: "Hyejin", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000006", name: "Yejun", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000007", name: "Aaron", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Thu", allDay: true },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000008", name: "Bicky", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Sat", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000009", name: "Nee", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000010", name: "Tommy", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000011", name: "Ellie", isTrainee: false,
    availability: [
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000012", name: "Lany", isTrainee: false,
    availability: [
      { day: "Fri", allDay: false, startHour: 18, endType: "closing" },
      { day: "Sat", allDay: true },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "00000000-0000-0000-0000-000000000013", name: "Junsung", isTrainee: false,
    availability: [
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sat", allDay: true },
    ],
    unavailableDates: [],
  },
];

export const mockShifts: Shift[] = [
  // 7/8 Wed Morning
  {
    id: "m-2026-07-08", date: "2026-07-08", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000007", startTime: "11:00am" },  // Aaron - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000001", startTime: "10:30am" },  // Taeyoon - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000008", startTime: "10:30am" },  // Bicky - B
    ],
  },
  // 7/8 Wed Night
  {
    id: "n-2026-07-08", date: "2026-07-08", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000001" },  // Taeyoon - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000009", startTime: "4:00pm" },  // Nee - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000008" },  // Bicky - B
      { employeeId: "00000000-0000-0000-0000-000000000007" },  // Aaron
    ],
  },
  // 7/9 Thu Morning
  {
    id: "m-2026-07-09", date: "2026-07-09", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000008", startTime: "11:00am" },  // Bicky - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000007", startTime: "10:30am" },  // Aaron - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000013", startTime: "10:30am" }, // Junsung - B
    ],
  },
  // 7/9 Thu Night
  {
    id: "n-2026-07-09", date: "2026-07-09", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000013" },  // Junsung - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000008" },  // Bicky - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000005", startTime: "4:00pm" },  // Hyejin - B
      { employeeId: "00000000-0000-0000-0000-000000000007" },  // Aaron
    ],
  },
  // 7/10 Fri Morning
  {
    id: "m-2026-07-10", date: "2026-07-10", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000007", startTime: "12:00pm" },  // Aaron - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000002", startTime: "11:00am" },  // Somi - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000005", startTime: "10:30am" },  // Hyejin - B
      { employeeId: "00000000-0000-0000-0000-000000000001", startTime: "10:30am" },  // Taeyoon
    ],
  },
  // 7/10 Fri Night
  {
    id: "n-2026-07-10", date: "2026-07-10", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000013", startTime: "4:00pm" },  // Junsung - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000009", startTime: "4:00pm" },  // Nee - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000002" },  // Somi - B
      { employeeId: "00000000-0000-0000-0000-000000000007" },  // Aaron
      { employeeId: "00000000-0000-0000-0000-000000000005" },  // Hyejin
      { employeeId: "00000000-0000-0000-0000-000000000012", startTime: "6:00pm" },  // Lany
    ],
  },
  // 7/11 Sat Morning
  {
    id: "m-2026-07-11", date: "2026-07-11", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000001", startTime: "11:00am" },  // Taeyoon - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000012", startTime: "11:00am" }, // Lany - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000005", startTime: "11:00am" },  // Hyejin - B
      { employeeId: "00000000-0000-0000-0000-000000000013", startTime: "10:30am" }, // Junsung
      { employeeId: "00000000-0000-0000-0000-000000000004", startTime: "10:30am" },  // Sarang
      { employeeId: "00000000-0000-0000-0000-000000000007", startTime: "11:00am" },  // Aaron
    ],
  },
  // 7/11 Sat Night
  {
    id: "n-2026-07-11", date: "2026-07-11", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000001" },  // Taeyoon - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000002", startTime: "3:45pm" },  // Somi - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000009", startTime: "6:00pm" },  // Nee - B
      { employeeId: "00000000-0000-0000-0000-000000000005" },  // Hyejin
      { employeeId: "00000000-0000-0000-0000-000000000012" },  // Lany
      { employeeId: "00000000-0000-0000-0000-000000000013" },  // Junsung
      { employeeId: "00000000-0000-0000-0000-000000000004" },  // Sarang
    ],
  },
  // 7/12 Sun Morning
  {
    id: "m-2026-07-12", date: "2026-07-12", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000004", startTime: "11:00am" },  // Sarang - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000012", startTime: "11:00am" }, // Lany - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000011", startTime: "10:30am" }, // Ellie - B
      { employeeId: "00000000-0000-0000-0000-000000000010", startTime: "10:30am" }, // Tommy
      { employeeId: "00000000-0000-0000-0000-000000000005" },  // Hyejin
    ],
  },
  // 7/12 Sun Night
  {
    id: "n-2026-07-12", date: "2026-07-12", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "00000000-0000-0000-0000-000000000004" },  // Sarang - H
      { roleId: "r2", employeeId: "00000000-0000-0000-0000-000000000002", startTime: "3:00pm" },  // Somi - C
      { roleId: "r3", employeeId: "00000000-0000-0000-0000-000000000011" },  // Ellie - B
      { employeeId: "00000000-0000-0000-0000-000000000012" },  // Lany
      { employeeId: "00000000-0000-0000-0000-000000000005" },  // Hyejin
      { employeeId: "00000000-0000-0000-0000-000000000010" },  // Tommy
    ],
  },
];
export function getMondayOfWeek(date: Date): Date {
  const day = date.getDay();
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((day + 6) % 7));
  return monday;
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatWeekRange(start: Date): string {
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const format = (d: Date) =>
    `${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}/${d.getFullYear()}`;
  return `${format(start)} to ${format(end)}`;
}