import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { Badge } from '@/components/ui/badge'
import {
  MapPin,
  Clock,
  AlertTriangle,
  Droplets,
  Package,
  Info,
} from 'lucide-react'

interface DisasterPopupCardProps {
  info: any
}

export const DisasterPopupCard = ({ info }: DisasterPopupCardProps) => {
  const { title, type, severity, createdAt, description } = info

  // 定義類型對應的顏色與 Icon
  const getTypeConfig = (t: string) => {
    switch (t) {
      case 'FIRE':
        return {
          label: '火災',
          color: 'bg-red-50 text-red-700 border-red-200',
          icon: <AlertTriangle className='h-4 w-4 text-red-500' />,
          headerBg: 'bg-red-500',
        }
      case 'FLOOD':
        return {
          label: '淹水',
          color: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <Droplets className='h-4 w-4 text-blue-500' />,
          headerBg: 'bg-blue-500',
        }
      case 'MATERIAL':
        return {
          label: '物資',
          color: 'bg-green-50 text-green-700 border-green-200',
          icon: <Package className='h-4 w-4 text-green-500' />,
          headerBg: 'bg-green-500',
        }
      default:
        return {
          label: '其他',
          color: 'bg-slate-50 text-slate-700 border-slate-200',
          icon: <Info className='h-4 w-4 text-slate-500' />,
          headerBg: 'bg-slate-500',
        }
    }
  }

  const config = getTypeConfig(type)

  return (
    // 移除原本的 padding，改用更緊湊的佈局
    <div className='w-full overflow-hidden rounded-md bg-white'>
      {/* 1. 頂部色條裝飾 (視覺引導) */}
      <div className={`h-2 w-full ${config.headerBg}`} />

      <div className='space-y-3 p-4'>
        {/* 標題與類型 */}
        <div className='flex items-start justify-between gap-2 pr-10'>
          <h3 className='text-lg leading-snug font-bold text-slate-900'>
            {title}
          </h3>
          <div
            className={`flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium ${config.color}`}
          >
            {config.icon}
            {config.label}
          </div>
        </div>

        {/* 時間與嚴重程度 */}
        <div className='flex items-center gap-3 text-xs text-slate-500'>
          <div className='flex items-center gap-1'>
            <Clock className='h-3.5 w-3.5' />
            {createdAt
              ? format(new Date(createdAt), 'MM/dd HH:mm', { locale: zhTW })
              : '--:--'}
          </div>
          <div className='flex items-center gap-1'>
            <span
              className={`h-2 w-2 rounded-full ${Number(severity) === 3 ? 'animate-pulse bg-red-500' : Number(severity) === 2 ? 'bg-yellow-500' : 'bg-green-500'}`}
            />
            {Number(severity) === 3
              ? '緊急處理'
              : Number(severity) === 2
                ? '需注意'
                : '狀況輕微'}
          </div>
        </div>

        {/* 詳細描述 (有資料才顯示) */}
        {description ? (
          <div className='rounded-md border border-slate-100 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700'>
            {description}
          </div>
        ) : (
          <div className='text-xs text-slate-400 italic'>無詳細描述</div>
        )}
      </div>

      {/*/!* 底部按鈕區 *!/*/}
      {/*<div className="bg-slate-50 px-4 py-2 border-t border-slate-100 flex justify-end">*/}
      {/*    <button*/}
      {/*        className="text-xs font-semibold text-slate-900 flex items-center gap-1 hover:text-blue-600 transition-colors">*/}
      {/*        查看完整履歷 <MapPin className="w-3 h-3"/>*/}
      {/*    </button>*/}
      {/*</div>*/}
    </div>
  )
}
