'use client'

import { Source, Layer } from 'react-map-gl/maplibre'
import type {
  CircleLayerSpecification,
  SymbolLayerSpecification,
} from 'maplibre-gl'
import { useReportStore } from '@/store/useReportStore'

// --- Layer Styles (樣式定義) ---

const clusterLayer: CircleLayerSpecification = {
  id: 'clusters',
  type: 'circle',
  source: 'disasters',
  filter: ['has', 'point_count'],
  paint: {
    'circle-color': [
      'step',
      ['get', 'point_count'],
      '#3b82f6',
      10, // < 10: 藍色
      '#eab308',
      50, // 10-50: 黃色
      '#ef4444', // > 50: 紅色
    ],
    'circle-radius': ['step', ['get', 'point_count'], 20, 100, 30, 750, 40],
    'circle-stroke-width': 2,
    'circle-stroke-color': '#ffffff',
  },
}

const clusterCountLayer: SymbolLayerSpecification = {
  id: 'cluster-count',
  type: 'symbol',
  source: 'disasters',
  filter: ['has', 'point_count'],
  layout: {
    'text-field': '{point_count_abbreviated}',
    'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
    'text-size': 12,
  },
  paint: { 'text-color': '#ffffff' },
}

const unclusteredPointLayer: CircleLayerSpecification = {
  id: 'unclustered-point',
  type: 'circle',
  source: 'disasters',
  filter: ['!', ['has', 'point_count']],
  paint: {
    'circle-color': [
      'match',
      ['get', 'type'],
      'FIRE',
      '#ef4444',
      'FLOOD',
      '#0ea5e9',
      'MATERIAL',
      '#22c55e',
      '#64748b',
    ],
    'circle-radius': 8,
    'circle-stroke-width': 2,
    'circle-stroke-color': '#fff',
  },
}

export const DisasterClusters = () => {
  // 監聽 Store 資料
  const disasters = useReportStore((state) => state.disasters)

  return (
    <Source
      id='disasters'
      type='geojson'
      data={disasters}
      cluster={true}
      clusterMaxZoom={14}
      clusterRadius={50}
    >
      <Layer {...clusterLayer} />
      <Layer {...clusterCountLayer} />
      <Layer {...unclusteredPointLayer} />
    </Source>
  )
}
