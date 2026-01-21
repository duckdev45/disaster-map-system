'use client'

import dynamic from 'next/dynamic'
import {DisasterClusters} from '@/features/map/components/DisasterClusters'
import {ReportDialog} from '@/features/report/components/ReportDialog'
import {DisasterPopupCard} from '@/features/map/components/DisasterPopupCard'
import {useState, useRef, useEffect} from 'react'
import {useReportStore} from '@/store/useReportStore'
import {PulsingMarker} from "@/features/map/components/PulsingMarker";

// 引入 MapLibre 的型別與元件
import type {MapRef, MapLayerMouseEvent} from 'react-map-gl/maplibre'
import type {GeoJSONSource} from 'maplibre-gl'
import {Popup} from 'react-map-gl/maplibre'

// 動態載入 Map 元件 (ssr: false)
const Map = dynamic(
    () => import('@/components/ui/map').then((mod) => mod.Map),
    {
        ssr: false,
        loading: () => (
            <div
                className='flex h-[65vh] w-full animate-pulse items-center justify-center rounded-xl bg-slate-100 text-slate-400'>
                載入地圖模組中...
            </div>
        ),
    }
)

export default function HomePage() {
    // 建立地圖的 Ref，操控地圖
    const mapRef = useRef<MapRef>(null)

    // 建立 Popup 的 State，存被點選的災情資料
    const [popupInfo, setPopupInfo] = useState<any>(null)

    // 讀取 Store 資料
    const disasters = useReportStore((state) => state.disasters)

    // 篩選出「緊急 (severity === 3)」的災情
    // 把 GeoJSON Feature 轉回 React Node
    const urgentReports = disasters.features.filter(
        (f) => f.properties?.severity === 3
    );

    // 處理 Hydration (避免 Server 端跟 Client 端數字不一致報錯)
    const [count, setCount] = useState(0)
    useEffect(() => {
        // 等到瀏覽器端 (Client) 載入完成，再更新數字
        setCount(disasters.features.length)
    }, [disasters.features.length])

    // 處理點擊地圖事件
    const onMapClick = async (event: MapLayerMouseEvent) => {
        const feature = event.features?.[0]

        // 如果沒點到任何東西，就關閉 Popup
        if (!feature) {
            setPopupInfo(null)
            return
        }

        const clusterId = feature.properties?.cluster_id

        // 情況 A：點到了「聚合球 (Cluster)」 -> 執行放大動畫
        if (clusterId) {
            const map = mapRef.current?.getMap()
            const source = map?.getSource('disasters') as GeoJSONSource

            if (source && map) {
                // 計算下一層的 Zoom level
                const zoom = await source.getClusterExpansionZoom(clusterId)
                map.easeTo({
                    center: (feature.geometry as any).coordinates,
                    zoom: zoom + 1, // 放大一點
                    duration: 500, // 動畫時間
                })
            }
            return
        }

        // 情況 B：點到了「單一災情點」 -> 顯示 Popup
        // 檢查 layer id 是否為設定的 'unclustered-point'
        if (feature.layer.id === 'unclustered-point') {
            const coordinates = (feature.geometry as any).coordinates

            // 設定 Popup 資訊
            setPopupInfo({
                longitude: coordinates[0],
                latitude: coordinates[1],
                properties: feature.properties, // 這裡面有 title, type, severity...
            })

            // 讓地圖中心稍微飛過去
            mapRef.current?.flyTo({
                center: [coordinates[0], coordinates[1]],
                duration: 600,
                offset: [0, 100],
            })
        }
    }

    return (
        <main className='container mx-auto space-y-6 p-4 md:p-8'>
            <header>
                <h1 className='text-3xl font-bold tracking-tight text-slate-900'>
                    災情通報系統
                </h1>
            </header>

            {/* 地圖區塊 */}
            <section className='relative h-[65vh] w-full'>
                <Map
                    ref={mapRef} // 綁定 Ref
                    initialViewState={{
                        longitude: 120.3015,
                        latitude: 22.6139,
                        zoom: 11,
                    }}
                    interactiveLayerIds={['clusters', 'unclustered-point']}
                    onClick={onMapClick}
                >
                    {/* 災情點圖層 */}
                    <DisasterClusters/>

                    {/* 疊加緊急災情的呼吸燈 Marker */}
                    {urgentReports.map((report) => {
                        const [lng, lat] = (report.geometry as any).coordinates;
                        return (
                            <PulsingMarker
                                key={report.properties?.id}
                                longitude={lng}
                                latitude={lat}
                                type={report.properties?.type as any}
                            />
                        );
                    })}

                    {popupInfo && (
                        <Popup
                            longitude={popupInfo.longitude}
                            latitude={popupInfo.latitude}
                            anchor='bottom' // 指針朝下
                            offset={15} // 距離點位高一點
                            onClose={() => setPopupInfo(null)}
                            closeOnClick={false}
                            className='min-w-60'
                        >
                            <DisasterPopupCard info={popupInfo.properties}/>
                        </Popup>
                    )}
                </Map>
            </section>

            {/* 功能區 */}
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                <div className='flex flex-col justify-between rounded-lg border bg-white p-4 shadow-sm'>
                    <div>
                        <h3 className='mb-2 font-semibold'>目前災情統計</h3>
                        <p className='text-3xl font-bold text-slate-800'>
                            {count}
                            <span className='text-sm font-normal text-slate-500'>件</span>
                        </p>
                    </div>
                    <div className='mt-2 text-xs text-slate-400'>
                        資料來源：即時回報系統
                    </div>
                </div>

                <div
                    className='flex flex-col items-start justify-center gap-4 rounded-lg border bg-white p-4 shadow-sm md:col-span-2'>
                    <div>
                        <h3 className='mb-1 font-semibold'>快速通報</h3>
                        <p className='text-sm text-slate-500'>
                            若發現新的災情或物資需求，請點擊下方按鈕進行回報。
                        </p>
                    </div>
                    <div className='w-full md:w-auto'>
                        <ReportDialog/>
                    </div>
                </div>
            </div>
        </main>
    )
}
