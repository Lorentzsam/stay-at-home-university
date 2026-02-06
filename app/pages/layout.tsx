import { BreadcrumbWrapper } from '@/components/breadcrumbWrapper'

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="container py-10">
      <BreadcrumbWrapper items={[{ label: '页面' }]} />
      <div className="mx-auto max-w-3xl">
        {children}
      </div>
    </div>
  )
}
