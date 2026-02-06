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
import { generateDiploma } from '@/lib/generateDiploma'
import { downloadPDF } from '@/lib/downloadPDF'
import { Loader2 } from 'lucide-react'

const diplomaSchema = z.object({
  name: z.string().min(1, '请输入姓名'),
  major: z.string().min(1, '请输入专业'),
  degree: z.string().min(1, '请输入学位'),
  language: z.enum(['zh', 'en']),
})

type DiplomaFormData = z.infer<typeof diplomaSchema>

export function DiplomaForm() {
  const [isGenerating, setIsGenerating] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DiplomaFormData>({
    resolver: zodResolver(diplomaSchema),
    defaultValues: {
      language: 'zh',
    },
  })

  const onSubmit = async (data: DiplomaFormData) => {
    setIsGenerating(true)
    try {
      const blob = await generateDiploma(data)
      const filename = `毕业证书_${data.name}_${Date.now()}.pdf`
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
        <CardDescription>请填写以下信息以生成您的毕业证书</CardDescription>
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
            <Label htmlFor="major">专业</Label>
            <Input
              id="major"
              {...register('major')}
              placeholder="请输入专业名称"
            />
            {errors.major && (
              <p className="text-sm text-destructive">{errors.major.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="degree">学位</Label>
            <Input
              id="degree"
              {...register('degree')}
              placeholder="例如：学士学位、硕士学位"
            />
            {errors.degree && (
              <p className="text-sm text-destructive">{errors.degree.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">语言</Label>
            <Select id="language" {...register('language')}>
              <option value="zh">中文</option>
              <option value="en">English</option>
            </Select>
            {errors.language && (
              <p className="text-sm text-destructive">
                {errors.language.message}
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
              '生成毕业证书'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
