import { DiplomaForm } from './components/diplomaForm'
import { BreadcrumbWrapper } from '@/components/breadcrumbWrapper'

export const metadata = {
  title: '毕业证书生成器 - Stay at Home University',
  description: '生成您的 Stay at Home University 毕业证书',
}

export default function DiplomaPage() {
  return (
    <div className="container py-10">
      <BreadcrumbWrapper items={[{ label: '毕业证书' }]} />
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-4xl font-bold">毕业证书生成器</h1>
        <p className="mb-8 text-muted-foreground">
          填写以下信息，生成您的个性化毕业证书
        </p>
        <DiplomaForm />
      </div>
    </div>
  )
}
