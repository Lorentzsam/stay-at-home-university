# Stay at Home University

一个有趣的"在家大学"恶搞网站，使用 Next.js 16 构建。

## 功能特性

- 🏠 在家学习主题
- 📜 录取通知书生成器
- 🎓 毕业证书生成器
- ⭐ 学生评价展示
- 🌓 暗色/亮色主题切换（当前固定为白色主题）
- 📱 响应式设计

## 技术栈

- **Next.js 16.1.1** - React 框架
- **React 19.2.3** - UI 库
- **TypeScript 5.9.3** - 类型安全
- **Tailwind CSS 4.1.18** - 样式框架
- **MDX** - Markdown + JSX
- **pdf-lib** - PDF 生成
- **react-hook-form** - 表单处理
- **zod** - 数据验证

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

## 项目结构

```
├── app/                    # Next.js App Router
│   ├── admission/         # 录取通知书页面
│   ├── diploma/           # 毕业证书页面
│   ├── review/            # 评价页面
│   └── pages/             # MDX 内容页面
├── components/            # React 组件
│   ├── home/             # 首页组件
│   ├── review/           # 评价组件
│   └── ui/               # UI 组件库
├── lib/                   # 工具函数
│   ├── generateAdmission.tsx
│   ├── generateDiploma.tsx
│   └── downloadPDF.tsx
└── public/                # 静态资源
    └── images/            # 图片资源（包含校徽）
```

## 重要提示

⚠️ **免责声明**：本网站仅供娱乐用途，生成的所有文档不具有任何法律效力。

## 许可证

MIT License
