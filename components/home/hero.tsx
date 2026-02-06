'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, GraduationCap, Home } from 'lucide-react'
import Typewriter from 'typewriter-effect'

export function Hero() {
  return (
    <section className="container space-y-6 py-20 md:py-32 lg:py-40">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
        <div className="mb-4">
          <img 
            src="/images/logo.png" 
            alt="Stay at Home University Logo" 
            className="h-24 w-24 mx-auto md:h-32 md:w-32 object-contain"
          />
        </div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tighter md:text-6xl lg:text-7xl">
          <span className="block">Stay at Home</span>
          <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            University
          </span>
        </h1>
        <div className="h-12 text-xl md:text-2xl">
          <Typewriter
            options={{
              strings: [
                '在家就能上的大学',
                '无需出门，轻松毕业',
                '最舒适的大学体验',
                '你的梦想，从家开始',
              ],
              autoStart: true,
              loop: true,
              delay: 75,
            }}
          />
        </div>
        <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
          欢迎来到 Stay at Home University！我们提供最便捷的在线教育体验，
          让您在家就能获得大学文凭。无需通勤，无需宿舍，只需一台电脑和一颗学习的心。
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="text-lg">
            <Link href="/admission">
              生成录取通知书
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg">
            <Link href="/diploma">
              生成毕业证书
              <GraduationCap className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
