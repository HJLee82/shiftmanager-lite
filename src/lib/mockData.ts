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
    id: "1", name: "Taeyoon", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Thu", allDay: false, startHour: 10.5, endType: "break" },
      { day: "Fri", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "2", name: "Somi", isTrainee: false,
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
    id: "3", name: "Taewon", isTrainee: false,
    availability: [
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sun", allDay: false, startHour: 16, endType: "closing" },
    ],
    unavailableDates: [],
  },
  {
    id: "4", name: "Sarang", isTrainee: false,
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
    id: "5", name: "Hyejin", isTrainee: false,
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
    id: "6", name: "Yejun", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "7", name: "Aaron", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Thu", allDay: true },
      { day: "Fri", allDay: true },
      { day: "Sat", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "8", name: "Bicky", isTrainee: false,
    availability: [
      { day: "Wed", allDay: true },
      { day: "Sat", allDay: false, startHour: 10.5, endType: "break" },
    ],
    unavailableDates: [],
  },
  {
    id: "9", name: "Nee", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
    ],
    unavailableDates: [],
  },
  {
    id: "10", name: "Tommy", isTrainee: false,
    availability: [
      { day: "Wed", allDay: false, startHour: 16, endType: "closing" },
      { day: "Thu", allDay: false, startHour: 16, endType: "closing" },
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "11", name: "Ellie", isTrainee: false,
    availability: [
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "12", name: "Lany", isTrainee: false,
    availability: [
      { day: "Fri", allDay: false, startHour: 18, endType: "closing" },
      { day: "Sat", allDay: true },
      { day: "Sun", allDay: true },
    ],
    unavailableDates: [],
  },
  {
    id: "13", name: "Junsung", isTrainee: false,
    availability: [
      { day: "Fri", allDay: false, startHour: 16, endType: "closing" },
      { day: "Sat", allDay: true },
    ],
    unavailableDates: [],
  },
];

export const mockShifts: Shift[] = [
  // 7/8 Wed Morning (AM1+AM2 합침)
  {
    id: "m-2026-07-08", date: "2026-07-08", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "7", startTime: "11:00am" },  // Aaron - H
      { roleId: "r2", employeeId: "1", startTime: "10:30am" },  // Taeyoon - C
      { roleId: "r3", employeeId: "8", startTime: "10:30am" },  // Bicky - B
    ],
  },
  // 7/8 Wed Night
  {
    id: "n-2026-07-08", date: "2026-07-08", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "1" },                        // Taeyoon - H
      { roleId: "r2", employeeId: "9", startTime: "4:00pm" },   // Nee - C
      { roleId: "r3", employeeId: "8" },                        // Bicky - B
      { employeeId: "7" },                        // Aaron 
    ],
  },

  // 7/9 Thu Morning
  {
    id: "m-2026-07-09", date: "2026-07-09", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "8", startTime: "11:00am" },  // Bicky - H
      { roleId: "r2", employeeId: "7", startTime: "10:30am" },  // Aaron - C
      { roleId: "r3", employeeId: "13", startTime: "10:30am" }, // Junsung - B
    ],
  },
  // 7/9 Thu Night
  {
    id: "n-2026-07-09", date: "2026-07-09", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "13" },                       // Junsung - H
      { roleId: "r2", employeeId: "8" },                        // Bicky - C
      { roleId: "r3", employeeId: "5", startTime: "4:00pm" },   // Hyejin - B
      { employeeId: "7" },                        // Aaron 
    ],
  },

  // 7/10 Fri Morning
  {
    id: "m-2026-07-10", date: "2026-07-10", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "7", startTime: "12:00pm" },  // Aaron - H
      { roleId: "r2", employeeId: "2", startTime: "11:00am" },  // Somi - C
      { roleId: "r3", employeeId: "5", startTime: "10:30am" },  // Hyejin - B
      { employeeId: "1", startTime: "10:30am" },  // Taeyoon 
    ],
  },
  // 7/10 Fri Night
  {
    id: "n-2026-07-10", date: "2026-07-10", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "13", startTime: "4:00pm" },  // Junsung - H
      { roleId: "r2", employeeId: "9", startTime: "4:00pm" },   // Nee - C
      { roleId: "r3", employeeId: "2" },                        // Somi - B
      { employeeId: "7" },                        // Aaron 
      { employeeId: "5" },                        // Hyejin 
      { employeeId: "12", startTime: "6:00pm" },  // Lany
    ],
  },

  // 7/11 Sat Morning
  {
    id: "m-2026-07-11", date: "2026-07-11", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "1", startTime: "11:00am" },  // Taeyoon - H
      { roleId: "r2", employeeId: "12", startTime: "11:00am" }, // Lany - C
      { roleId: "r3", employeeId: "5", startTime: "11:00am" },  // Hyejin - B
      { employeeId: "13", startTime: "10:30am" }, // Junsung 
      { employeeId: "4", startTime: "10:30am" },  // Sarang 
      { employeeId: "7", startTime: "11:00am" },  // Aaron 
    ],
  },
  // 7/11 Sat Night
  {
    id: "n-2026-07-11", date: "2026-07-11", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "1" },                        // Taeyoon - H
      { roleId: "r2", employeeId: "2", startTime: "3:45pm" },   // Somi - C
      { roleId: "r3", employeeId: "9", startTime: "6:00pm" },   // Nee - B
      { employeeId: "5" },                        // Hyejin 
      { employeeId: "12" },                       // Lany 
      { employeeId: "13" },                       // Junsung 
      { employeeId: "4" },                        // Sarang 
    ],
  },

  // 7/12 Sun Morning
  {
    id: "m-2026-07-12", date: "2026-07-12", time: "10:30am - 3pm", startHour: 10,
    assignments: [
      { roleId: "r1", employeeId: "4", startTime: "11:00am" },  // Sarang - H
      { roleId: "r2", employeeId: "12", startTime: "11:00am" }, // Lany - C
      { roleId: "r3", employeeId: "11", startTime: "10:30am" }, // Ellie - B
      { employeeId: "10", startTime: "10:30am" }, // Tommy 
      { employeeId: "5" },                        // Hyejin 
    ],
  },
  // 7/12 Sun Night
  {
    id: "n-2026-07-12", date: "2026-07-12", time: "4:00pm - closing", startHour: 16,
    assignments: [
      { roleId: "r1", employeeId: "4" },                        // Sarang - H
      { roleId: "r2", employeeId: "2", startTime: "3:00pm" },   // Somi - C
      { roleId: "r3", employeeId: "11" },                       // Ellie - B
      { employeeId: "12" },                       // Lany 
      { employeeId: "5" },                        // Hyejin 
      { employeeId: "10" },                       // Tommy 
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
  return date.toISOString().split("T")[0];
}

export function formatWeekRange(start: Date): string {
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const format = (d: Date) =>
    `${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}/${d.getFullYear()}`;
  return `${format(start)} to ${format(end)}`;
}