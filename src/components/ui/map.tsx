'use client'

import * as React from 'react'
import MapLibre, {
  MapRef,
  Source,
  Layer,
  ViewStateChangeEvent,
  MapProps as MapLibreProps,
} from 'react-map-gl/maplibre'
import 'maplibre-gl/dist/maplibre-gl.css'
import { cn } from '@/lib/utils'

// --------------------------------------------------------
// 設定 TGOS 來源 (這裡先用環境變數，沒有的話用假資料防爆)
// --------------------------------------------------------
const TGOS_ID = process.env.NEXT_PUBLIC_TGOS_ID || ''
const TGOS_KEY = process.env.NEXT_PUBLIC_TGOS_KEY || ''

// 如果你有申請到 Key，URL 會長這樣 (注意 EPSG:3857)
const TGOS_WMTS_URL = `https://api.tgos.tw/Tile/TGOSMAP_W/WMTS/KV/1.0.0/TGOSMAP_W/default/GoogleMapsCompatible/{z}/{y}/{x}.png?AppID=${TGOS_ID}&APIKey=${TGOS_KEY}`

// 備用方案 (OpenStreetMap)，方便你還沒拿到 Key 時先開發 UI
const FALLBACK_URL =
  'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png'

// 決定要用哪張圖 (有 Key 就用 TGOS，沒有就用備用)
const TILE_URL = TGOS_ID && TGOS_KEY ? TGOS_WMTS_URL : FALLBACK_URL

// --------------------------------------------------------
// 定義型別 (Strict Mode)
// --------------------------------------------------------
interface MapProps extends MapLibreProps {
  className?: string
  children?: React.ReactNode
}

// --------------------------------------------------------
// Map Component 本體
// --------------------------------------------------------
const Map = React.forwardRef<MapRef, MapProps>(
  ({ className, children, style, ...props }, ref) => {
    return (
      <div
        className={cn(
          'relative h-full w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm',
          className
        )}
      >
        <MapLibre
          ref={ref}
          {...props}
          style={{ width: '100%', height: '100%', ...style }}
          // 這裡把 mapStyle 設為空，避免載入 maplibre 預設的向量圖（使用 raster）
          mapStyle={{ version: 8, sources: {}, layers: [] }}
        >
          {/* 注入底圖圖層 */}
          <Source
            id='basemap-source'
            type='raster'
            tiles={[TILE_URL]}
            tileSize={256}
          >
            <Layer
              id='basemap-layer'
              type='raster'
              paint={{ 'raster-opacity': 1 }}
              // 確保底圖永遠在最下面
              beforeId={undefined}
            />
          </Source>
          {children}
        </MapLibre>

        <div className='absolute right-4 bottom-4 rounded bg-white/80 px-2 py-1 text-xs text-slate-400 backdrop-blur-sm'>
          {TGOS_ID
            ? '圖資來源：內政部 TGOS'
            : '圖資來源：OpenStreetMap (Dev Mode)'}
        </div>
      </div>
    )
  }
)

Map.displayName = 'Map'

export { Map }
