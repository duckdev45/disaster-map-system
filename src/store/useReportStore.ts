import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { FeatureCollection, Feature, Point } from 'geojson'
import {
  MOCK_DISASTERS,
  DisasterType,
} from '@/features/map/data/mock-disasters'

// 定義單一災情點的資料結構 (跟 GeoJSON 保持一致)
export interface Report {
  id: string
  title: string
  type: DisasterType
  severity: number
  coordinates: [number, number] // [lng, lat]
  createdAt: string
  description?: string
}

interface ReportState {
  // 這是給 MapLibre 的標準 GeoJSON 格式
  disasters: FeatureCollection

  // Actions (動作)
  addReport: (report: Omit<Report, 'id' | 'createdAt'>) => void
  resetReports: () => void // 開發時如果不小心存爛了，可以重置
}

export const useReportStore = create<ReportState>()(
  persist(
    (set) => ({
      // 預設值先載入 Mock Data，這樣開發時地圖不會空空的
      disasters: MOCK_DISASTERS,

      addReport: (newReport) =>
        set((state) => {
          // 產生一個新的 GeoJSON Feature
          const newFeature: Feature<Point> = {
            type: 'Feature',
            properties: {
              id: crypto.randomUUID(), // 自動產生唯一 ID
              title: newReport.title,
              type: newReport.type,
              severity: newReport.severity,
              createdAt: new Date().toISOString(),
              description: newReport.description,
            },
            geometry: {
              type: 'Point',
              coordinates: newReport.coordinates,
            },
          }

          // 把新 Feature 加入現有的陣列中
          // 遵照 Immutable 更新原則
          return {
            disasters: {
              ...state.disasters,
              features: [...state.disasters.features, newFeature],
            },
          }
        }),

      resetReports: () => set({ disasters: MOCK_DISASTERS }),
    }),
    {
      name: 'disaster-storage', // 這是 localStorage 裡的 key 名稱
      storage: createJSONStorage(() => localStorage), // 指定存到 localStorage
    }
  )
)
