'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useEffect } from 'react'

const reviews = [
  {
    name: '张同学',
    rating: 5,
    text: '太方便了！在家就能上大学，终于实现了我的大学梦。',
  },
  {
    name: '李同学',
    rating: 5,
    text: '毕业证书看起来很正式，我已经用它找到了心仪的工作！',
  },
  {
    name: '王同学',
    rating: 5,
    text: '最棒的在线教育体验，强烈推荐给所有想在家学习的朋友。',
  },
  {
    name: '刘同学',
    rating: 5,
    text: '灵活的学习时间让我能够兼顾工作和学习，太完美了！',
  },
  {
    name: '陈同学',
    rating: 5,
    text: '录取通知书制作精美，让我感受到了真正的大学氛围。',
  },
]

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 3000 })]
  )

  useEffect(() => {
    if (emblaApi) {
      console.log(emblaApi.slideNodes())
    }
  }, [emblaApi])

  return (
    <section className="container py-20 md:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-4xl">
          学生评价
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          看看我们的学生怎么说
        </p>
      </div>
      <div className="overflow-hidden mt-12" ref={emblaRef}>
        <div className="flex">
          {reviews.map((review, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 px-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">{review.text}</p>
                  <p className="font-semibold">— {review.name}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
