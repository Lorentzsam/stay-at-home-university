import { BreadcrumbWrapper } from '@/components/breadcrumbWrapper'
import { ReviewCarousel } from '@/components/review/reviewCarousel'

export const metadata = {
  title: '学生评价 - Stay at Home University',
  description: '查看 Stay at Home University 学生的真实评价',
}

export default function ReviewPage() {
  return (
    <div className="container py-10">
      <BreadcrumbWrapper items={[{ label: '评价' }]} />
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-4xl font-bold">学生评价</h1>
        <p className="mb-8 text-muted-foreground">
          看看我们的学生对 Stay at Home University 的真实评价
        </p>
        <ReviewCarousel />
      </div>
    </div>
  )
}
