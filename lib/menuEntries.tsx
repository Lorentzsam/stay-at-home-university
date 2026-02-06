export interface MenuEntry {
  name: string
  href: string
}

export const menuEntries: MenuEntry[] = [
  { name: '首页', href: '/' },
  { name: '录取通知书', href: '/admission' },
  { name: '毕业证书', href: '/diploma' },
  { name: '评价', href: '/review' },
  { name: '关于', href: '/pages/about' },
]
