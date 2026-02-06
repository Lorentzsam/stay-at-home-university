import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, Clock, GraduationCap, Award, Users, BookOpen } from 'lucide-react'

const features = [
  {
    icon: Home,
    title: '在家学习',
    description: '无需离开舒适的家，随时随地开始学习。',
  },
  {
    icon: Clock,
    title: '灵活时间',
    description: '完全自主的学习时间，适合任何生活方式。',
  },
  {
    icon: GraduationCap,
    title: '快速毕业',
    description: '最短时间内获得大学文凭，开启人生新篇章。',
  },
  {
    icon: Award,
    title: '权威认证',
    description: '获得官方认可的毕业证书，提升职业竞争力。',
  },
  {
    icon: Users,
    title: '社区支持',
    description: '加入我们的在线社区，与同学交流学习经验。',
  },
  {
    icon: BookOpen,
    title: '丰富课程',
    description: '涵盖各个专业领域，满足不同学习需求。',
  },
]

export function Features() {
  return (
    <section className="container py-20 md:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-4xl">
          为什么选择我们？
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Stay at Home University 致力于提供最便捷、最灵活的教育体验
        </p>
      </div>
      <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3 mt-12">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-2">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
