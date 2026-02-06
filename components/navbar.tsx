'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { ModeToggle } from './mode-toggle'
import { menuEntries } from '@/lib/menuEntries'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <img 
            src="/images/logo.png" 
            alt="Stay at Home University Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold">Stay at Home University</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          {menuEntries.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === entry.href
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {entry.name}
            </Link>
          ))}
          <ModeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-2 md:hidden">
          <ModeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t md:hidden">
          <div className="container space-y-1 px-4 pb-4 pt-2">
            {menuEntries.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                  pathname === entry.href
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground'
                )}
              >
                {entry.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
