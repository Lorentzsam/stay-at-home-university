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
    text: '太方便了！在家就能上大学，终于实现了我的大学梦。录取通知书制作精美，让我感受到了真正的大学氛围。',
    date: '2024年1月',
  },
  {
    name: '李同学',
    rating: 5,
    text: '毕业证书看起来很正式，我已经用它找到了心仪的工作！整个学习过程非常灵活，完全适合我的生活方式。',
    date: '2024年2月',
  },
  {
    name: '王同学',
    rating: 5,
    text: '最棒的在线教育体验，强烈推荐给所有想在家学习的朋友。课程内容丰富，学习时间完全自主。',
    date: '2024年3月',
  },
  {
    name: '刘同学',
    rating: 5,
    text: '灵活的学习时间让我能够兼顾工作和学习，太完美了！证书质量很高，看起来很专业。',
    date: '2024年4月',
  },
  {
    name: '陈同学',
    rating: 5,
    text: '录取通知书制作精美，让我感受到了真正的大学氛围。整个申请过程非常简单快捷。',
    date: '2024年5月',
  },
  {
    name: '赵同学',
    rating: 5,
    text: '作为在职人士，这种学习方式太适合我了。毕业证书的格式很正式，完全满足我的需求。',
    date: '2024年6月',
  },
]

export function ReviewCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 4000 })]
  )

  useEffect(() => {
    if (emblaApi) {
      console.log(emblaApi.slideNodes())
    }
  }, [emblaApi])

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="flex-[0_0_100%] min-w-0 px-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
          >
            <Card className="h-full">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {review.text}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">— {review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
