import { createClient } from '@supabase/supabase-js'
import { type Shift } from '@/lib/mockData'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function fetchEmployees() {
  const { data, error } = await supabase
    .from('employees')
    .select('employee_id, name, is_trainee')
    .eq('active', true)
    .order('name')

  if (error) throw error

  return data.map((emp) => ({
    id: emp.employee_id,
    name: emp.name,
    isTrainee: emp.is_trainee ?? false,
  }))
}

// role name → settingsStore role id 매핑
const ROLE_NAME_TO_ID: Record<string, string> = {
  'Host': 'r1',
  'Center': 'r2',
  'Banchan': 'r3',
}

// "10:30:00" → "10:30am"
function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'pm' : 'am'
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours
  return `${displayHours}:${String(minutes).padStart(2, '0')}${period}`
}

export async function fetchSchedules(startDate: string, endDate: string): Promise<Shift[]> {
  const { data, error } = await supabase
    .from('shift_assignments')
    .select(`
      assignment_id,
      employee_id,
      shift_definition_id,
      arrival_time,
      role,
      schedules!inner(schedule_id, schedule_date),
      shift_definitions!inner(shift_name, start_time, end_type)
    `)
    .gte('schedules.schedule_date', startDate)
    .lte('schedules.schedule_date', endDate)

  if (error) throw error

  // shift_definition_id + schedule_date 기준으로 그룹핑
  const shiftMap = new Map<string, Shift>()

  data.forEach((row: any) => {
    const schedule = row.schedules
    const shiftDef = row.shift_definitions
    const shiftKey = `${schedule.schedule_date}-${row.shift_definition_id}`

    if (!shiftMap.has(shiftKey)) {
      const startHour = parseInt(shiftDef.start_time.split(':')[0])
      const endLabel = shiftDef.end_type === 'break_time' ? '3pm' : 'closing'

      shiftMap.set(shiftKey, {
        id: shiftKey,
        date: schedule.schedule_date,
        time: `${formatTime(shiftDef.start_time)} - ${endLabel}`,
        startHour,
        assignments: [],
      })
    }

    const shift = shiftMap.get(shiftKey)!
    shift.assignments.push({
      roleId: row.role ? ROLE_NAME_TO_ID[row.role] : undefined,
      employeeId: row.employee_id,
      startTime: row.arrival_time ? formatTime(row.arrival_time) : undefined,
    })
  })

  return Array.from(shiftMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date) || a.startHour - b.startHour
  )
}