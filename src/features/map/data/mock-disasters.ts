import { FeatureCollection } from 'geojson'

// 定義災情類型
export type DisasterType = 'FLOOD' | 'FIRE' | 'MATERIAL' // 積水, 火災, 物資

export const MOCK_DISASTERS: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // 產生 20 個高雄市區的假災情
    ...Array.from({ length: 20 }).map((_, i) => ({
      type: 'Feature' as const,
      properties: {
        id: `ks-${i}`,
        title: `高雄市區工地回報 #${i + 1}`,
        type: i % 3 === 0 ? 'FIRE' : 'FLOOD', // 隨機分配類型
        severity: Math.floor(Math.random() * 3) + 1, // 嚴重程度 1-3
      },
      geometry: {
        type: 'Point' as const,
        coordinates: [
          120.3 + (Math.random() - 0.5) * 0.1, // 隨機分佈在高雄經度
          22.62 + (Math.random() - 0.5) * 0.1, // 隨機分佈在高雄緯度
        ],
      },
    })),
    // 產生 5 個台南的物資點
    ...Array.from({ length: 5 }).map((_, i) => ({
      type: 'Feature' as const,
      properties: {
        id: `tn-${i}`,
        title: `台南物資站 #${i + 1}`,
        type: 'MATERIAL',
        severity: 1,
      },
      geometry: {
        type: 'Point' as const,
        coordinates: [
          120.2 + (Math.random() - 0.5) * 0.05,
          22.99 + (Math.random() - 0.5) * 0.05,
        ],
      },
    })),
  ],
}
