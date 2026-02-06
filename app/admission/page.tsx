import { AdmissionForm } from './components/admissionForm'
import { BreadcrumbWrapper } from '@/components/breadcrumbWrapper'

export const metadata = {
  title: '录取通知书生成器 - Stay at Home University',
  description: '生成您的 Stay at Home University 录取通知书',
}

export default function AdmissionPage() {
  return (
    <div className="container py-10">
      <BreadcrumbWrapper />
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-4xl font-bold">录取通知书生成器</h1>
        <p className="mb-8 text-muted-foreground">
          填写以下信息，生成您的个性化录取通知书
        </p>
        <AdmissionForm />
      </div>
    </div>
  )
}
