//@ts-nocheck

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useReportStore } from '@/store/useReportStore'
import { reportFormSchema, ReportFormValues, DISASTER_TYPES } from '../schema'
import { MapPin, Loader2, CheckCircle2 } from 'lucide-react'

// UI Components
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export function ReportDialog() {
  const [open, setOpen] = useState(false)

  // 處理 GPS Loading 狀態
  const [isLocating, setIsLocating] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  const addReport = useReportStore((state) => state.addReport)

  // 初始化表單
  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      title: '',
      type: 'FIRE',
      severity: 1, // 預設輕微
      description: '',
    },
  })

  // 呼叫瀏覽器 GPS
  const handleGetLocation = () => {
    setIsLocating(true)
    setLocationError(null)

    if (!navigator.geolocation) {
      setLocationError('你的瀏覽器不支援地理定位')
      setIsLocating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // 成功抓到位置
        const { latitude, longitude } = position.coords

        // 更新表單數值
        form.setValue('lat', latitude)
        form.setValue('lng', longitude)

        // 清除可能存在的錯誤訊息
        form.clearErrors(['lat', 'lng'])

        setIsLocating(false)
      },
      (error) => {
        // 失敗處理
        console.error('GPS Error:', error)
        let errorMsg = '無法取得位置'
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMsg = '請允許瀏覽器存取位置權限'
            break
          case error.TIMEOUT:
            errorMsg = '定位逾時，請再試一次'
            break
        }
        setLocationError(errorMsg)
        setIsLocating(false)
      },
      {
        enableHighAccuracy: true, // 要求高精準度 (手機會開 GPS)
        timeout: 5000, // 5秒沒抓到就報錯
        maximumAge: 0, // 不使用快取，一定要最新的
      }
    )
  }

  // 送出表單的邏輯
  function onSubmit(data: ReportFormValues) {
    addReport({
      title: data.title,
      type: data.type,
      severity: data.severity,
      coordinates: [data.lng, data.lat], // GeoJSON 格式: [lng, lat]
      description: data.description,
    })

    console.log('通報成功:', data)
    setOpen(false)
    form.reset()
  }

  // 監聽目前的經緯度數值，用來決定 UI 顯示狀態
  const currentLat = form.watch('lat')
  const currentLng = form.watch('lng')
  const hasLocation = !!currentLat && !!currentLng

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='w-full bg-slate-900 text-white hover:bg-slate-800'>
          新增通報點
        </Button>
      </DialogTrigger>

      <DialogContent className='sm:max-w-106.25'>
        <DialogHeader>
          <DialogTitle>建立新通報</DialogTitle>
          <DialogDescription>
            請允許瀏覽器存取位置以標記準確地點。
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            {/* 標題欄位 */}
            <FormField
              control={form.control}
              name='title'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>通報標題</FormLabel>
                  <FormControl>
                    <Input placeholder='' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* 類型選擇 */}
            <FormField
              control={form.control}
              name='type'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>災害類型</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder='選擇類型' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {DISASTER_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* 嚴重程度 (1-5) */}
            <FormField
              control={form.control}
              name='severity'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>嚴重程度 (1-3)</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    // defaultValue={String(field.value)}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder='選擇嚴重程度' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value='1'>🟢 1 - 輕微</SelectItem>
                      <SelectItem value='2'>🟡 2 - 中度</SelectItem>
                      <SelectItem value='3'>🔴 3 - 緊急</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* GPS 定位區塊 */}
            <div className='space-y-2'>
              <FormLabel className={locationError ? 'text-red-500' : ''}>
                通報位置{' '}
                {hasLocation && (
                  <span className='ml-2 text-xs text-green-600'>(已定位)</span>
                )}
              </FormLabel>

              <div className='flex gap-2'>
                {/* 按鈕：取得位置 */}
                <Button
                  type='button'
                  variant={hasLocation ? 'outline' : 'secondary'}
                  className={`relative w-full ${hasLocation ? 'border-green-500 bg-green-50 text-green-700' : ''}`}
                  onClick={handleGetLocation}
                  disabled={isLocating}
                >
                  {isLocating ? (
                    <>
                      <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                      定位中...
                    </>
                  ) : hasLocation ? (
                    <>
                      <CheckCircle2 className='mr-2 h-4 w-4' />
                      重新定位
                    </>
                  ) : (
                    <>
                      <MapPin className='mr-2 h-4 w-4' />
                      點此取得目前 GPS 位置
                    </>
                  )}
                </Button>
              </div>

              {/* 顯示座標 (唯讀) */}
              {hasLocation && (
                <div className='flex gap-2 text-xs text-slate-500'>
                  <div className='flex-1 rounded bg-slate-100 px-2 py-1 text-center'>
                    緯度: {currentLat.toFixed(5)}
                  </div>
                  <div className='flex-1 rounded bg-slate-100 px-2 py-1 text-center'>
                    經度: {currentLng.toFixed(5)}
                  </div>
                </div>
              )}

              {/* 錯誤訊息顯示 */}
              {locationError && (
                <p className='flex items-center gap-1 text-sm font-medium text-red-500'>
                  {locationError}
                </p>
              )}

              {/* 讓 React Hook Form 顯示 validation error (如果使用者沒定位就按送出) */}
              <FormMessage>{form.formState.errors.lat?.message}</FormMessage>
            </div>

            {/* 描述欄位 */}
            <FormField
              control={form.control}
              name='description'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>詳細狀況</FormLabel>
                  <FormControl>
                    <Textarea placeholder='請描述現場狀況...' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='flex justify-end pt-4'>
              <Button type='submit' className='w-full' disabled={isLocating}>
                確認發送通報
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
