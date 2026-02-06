'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/form'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { generateAdmission } from '@/lib/generateAdmission'
import { downloadPDF } from '@/lib/downloadPDF'
import { Loader2 } from 'lucide-react'

const admissionSchema = z.object({
  name: z.string().min(1, '请输入姓名'),
  status: z.enum(['admitted', 'rejected']),
  degreeType: z.enum(['undergraduate', 'graduate']),
})

type AdmissionFormData = z.infer<typeof admissionSchema>

export function AdmissionForm() {
  const [isGenerating, setIsGenerating] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      status: 'admitted',
      degreeType: 'undergraduate',
    },
  })

  const onSubmit = async (data: AdmissionFormData) => {
    setIsGenerating(true)
    try {
      const blob = await generateAdmission(data)
      const filename = `录取通知书_${data.name}_${Date.now()}.pdf`
      downloadPDF(blob, filename)
    } catch (error) {
      console.error('生成PDF时出错:', error)
      alert('生成PDF时出错，请重试')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>填写信息</CardTitle>
        <CardDescription>请填写以下信息以生成您的录取通知书</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">姓名</Label>
            <Input
              id="name"
              {...register('name')}
              placeholder="请输入您的姓名"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">录取状态</Label>
            <Select id="status" {...register('status')}>
              <option value="admitted">已录取</option>
              <option value="rejected">未录取</option>
            </Select>
            {errors.status && (
              <p className="text-sm text-destructive">{errors.status.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="degreeType">学位类型</Label>
            <Select id="degreeType" {...register('degreeType')}>
              <option value="undergraduate">本科</option>
              <option value="graduate">研究生</option>
            </Select>
            {errors.degreeType && (
              <p className="text-sm text-destructive">
                {errors.degreeType.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                生成中...
              </>
            ) : (
              '生成录取通知书'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
