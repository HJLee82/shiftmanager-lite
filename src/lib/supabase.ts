import { createClient } from '@supabase/supabase-js'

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

  // DB 컬럼명 → 프론트 필드명으로 변환
  return data.map((emp) => ({
    id: emp.employee_id,
    name: emp.name,
    isTrainee: emp.is_trainee ?? false,
  }))
}