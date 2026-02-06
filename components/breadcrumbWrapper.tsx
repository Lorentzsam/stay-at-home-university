import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

interface BreadcrumbWrapperProps {
  items?: Array<{ label: string; href?: string }>
}

export function BreadcrumbWrapper({ items = [] }: BreadcrumbWrapperProps) {
  return (
    <nav className="mb-6 flex items-center space-x-2 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-foreground">
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="h-4 w-4" />
          {item.href ? (
            <Link href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  )
}
