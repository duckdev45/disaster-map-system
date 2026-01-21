import { z } from 'zod'

// 定義災情類型 Enum
export const DISASTER_TYPES = [
  { label: '🔥 火災', value: 'FIRE' },
  { label: '💧 積水/淹水', value: 'FLOOD' },
  { label: '📦 物資需求', value: 'MATERIAL' },
] as const

export const reportFormSchema = z.object({
  title: z.string().min(2, '標題至少要 2 個字').max(50, '標題太長了'),
  type: z.enum(['FIRE', 'FLOOD', 'MATERIAL'], '請選擇通報類型'),
  severity: z.string().transform((val) => parseInt(val, 10)),
  description: z.string().optional(),
  // 經緯度
  lat: z.number({ error: '請點擊「取得目前位置」進行定位' }),
  lng: z.number({ error: '請點擊「取得目前位置」進行定位' }),
})

export type ReportFormValues = z.infer<typeof reportFormSchema>
