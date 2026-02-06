'use client'

import React, { useState } from 'react'
import { 
  Menu, 
  X, 
  ArrowRight, 
  Download, 
  Printer, 
  PlayCircle, 
  BookOpen, 
  FileText, 
  Award,
  Search,
  ExternalLink,
  Sparkles,
  Loader2,
  GraduationCap
} from 'lucide-react'

// --- 常量数据与配置 ---
const API_KEY = "" // 运行时环境将提供

const COLORS = {
  navy: "#1B2A4E",
  crimson: "#8B1A1A",
  gold: "#C5A059",
  offWhite: "#FCFAF2"
}

const COURSES = [
  { id: 'SHU101', title: '深度睡眠与梦境管理', credits: 4, desc: '研究如何通过调整枕头角度优化进入REM睡眠的速度。' },
  { id: 'SHU202', title: '外卖平台优惠算法', credits: 3, desc: '基于博弈论的满减凑单策略，重点攻克"配送费"减免课题。' },
  { id: 'SHU305', title: '短视频语义流分析', credits: 2, desc: '分析上下滑动的手势动力学及其对专注力的负面反馈影响。' },
  { id: 'SHU401', title: '室内久坐骨骼演变', credits: 4, desc: '临床观察不同人体工学椅（或沙发）对颈椎曲度的重塑作用。' }
]

const VIDEO_LECTURES = [
  { title: "如何优雅地在网课中静音", duration: "12:45", instructor: "Prof. Mute" },
  { title: "冰箱里的微观生物学研究", duration: "25:30", instructor: "Dr. Leftover" },
  { title: "从床上拿起手机的力学原理", duration: "08:12", instructor: "Prof. Lazy" }
]

// --- Gemini API 辅助函数 ---
async function callGemini(prompt: string) {
  if (!API_KEY) {
    return "AI 录取官正在休息，请稍后再试。"
  }

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: "你是一个幽默、讽刺且一本正经胡说八道的居家蹲大学（SHU）首席录取官。你的回答要充满学术气息但内容荒诞。" }] }
  }

  let delay = 1000
  for (let i = 0; i < 5; i++) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const result = await response.json()
      return result.candidates?.[0]?.content?.parts?.[0]?.text || "服务器正在休息，请稍后再试。"
    } catch (error) {
      await new Promise(resolve => setTimeout(resolve, delay))
      delay *= 2
    }
  }
  return "AI 录取官正在梦游，请稍后再试。"
}

// --- 通用 UI 组件 ---

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 border-b-4 border-[#8B1A1A] pb-2 inline-block text-[#1B2A4E]">
    {children}
  </h2>
)

const PrimaryButton = ({ children, onClick, className = "", loading = false }: { 
  children: React.ReactNode
  onClick: () => void
  className?: string
  loading?: boolean
}) => (
  <button 
    onClick={onClick}
    disabled={loading}
    className={`bg-[#1B2A4E] text-white px-6 py-3 font-bold uppercase tracking-widest hover:bg-[#2a3b6d] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 ${className}`}
  >
    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : children}
  </button>
)

const CrimsonButton = ({ children, onClick, className = "" }: { 
  children: React.ReactNode
  onClick: () => void
  className?: string
}) => (
  <button 
    onClick={onClick}
    className={`bg-[#8B1A1A] text-white px-6 py-3 font-bold uppercase tracking-widest hover:bg-[#a12020] transition-colors flex items-center gap-2 ${className}`}
  >
    {children}
  </button>
)

// --- 模块组件 ---

const AdmissionSection = () => {
  const [name, setName] = useState('')
  const [showNotice, setShowNotice] = useState(false)
  const [aiComment, setAiComment] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!name) return
    setLoading(true)
    setShowNotice(true)
    const comment = await callGemini(`请为名为 ${name} 的准学生写一段简短的、充满讽刺学术风格的录取官评语。告诉他为什么他的"懒散"对我们学校至关重要。`)
    setAiComment(comment)
    setLoading(false)
  }

  return (
    <div className="space-y-12 py-10">
      <div className="max-w-2xl">
        <SectionTitle>Admission</SectionTitle>
        <p className="text-xl font-medium mb-6 text-[#1B2A4E]">
          Est. 2026. 加入由沙发、外卖与零社交组成的顶级学术殿堂。
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <input 
            type="text" 
            placeholder="输入您的法定姓名"
            className="flex-1 border-2 border-[#1B2A4E] px-4 py-3 font-mono outline-none focus:ring-2 focus:ring-[#8B1A1A] bg-[#FCFAF2]"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <PrimaryButton onClick={handleGenerate} loading={loading}>
            生成录取通知书
          </PrimaryButton>
        </div>
      </div>

      {showNotice && (
        <div className="border-[6px] border-[#1B2A4E] p-8 md:p-16 bg-[#FCFAF2] shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
          {/* 背景水印 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
             <Award className="w-[400px] h-[400px] text-[#1B2A4E]" />
          </div>

          <div className="max-w-2xl mx-auto space-y-8 font-serif text-[#1B2A4E] relative z-10">
            <div className="flex justify-between items-start border-b-2 border-[#1B2A4E] pb-4">
              <div className="flex items-center gap-2">
                <div className="bg-[#1B2A4E] p-1">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-black uppercase font-sans">SHU Admission Office</div>
              </div>
              <div className="text-sm font-mono uppercase font-bold text-[#8B1A1A]">BATCH: 2026-ALPHA</div>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl">亲爱的 <span className="font-bold underline decoration-[#8B1A1A]">{name || '申请人'}</span>：</p>
              <p className="leading-relaxed">
                我们怀着无比崇敬（以及对你极致懒惰的由衷羡慕）的心情通知你，你已被 <strong>居家蹲大学 (Stay at Home University)</strong> 录取。
                你的申请材料充分展示了你对"最小体力消耗"理论的深刻理解，以及在数字化隔离环境中的卓越适应力。
              </p>
              
              {aiComment && (
                <div className="bg-white/50 border-l-4 border-[#8B1A1A] p-4 italic text-sm">
                  <div className="flex items-center gap-2 mb-2 font-sans font-bold uppercase text-[#8B1A1A]">
                    <Sparkles className="w-4 h-4" /> AI 首席录取官点评:
                  </div>
                  "{aiComment}"
                </div>
              )}

              <p className="leading-relaxed">
                作为 <strong>2026 届"室内生存与认知停滞"</strong> 专业的正式学员，你的校区即是你的卧室，你的食堂即是冰箱。
              </p>
            </div>

            <div className="pt-10 flex justify-between items-end">
              <div>
                <div className="w-32 h-1 bg-[#1B2A4E] mb-2" />
                <p className="font-sans text-xs uppercase font-bold tracking-widest">The Admissions Board</p>
              </div>
              <div className="relative">
                <div className="absolute -top-12 -right-4 w-32 h-32 border-4 border-[#8B1A1A] rounded-full flex items-center justify-center text-[#8B1A1A] font-bold opacity-60 rotate-12 pointer-events-none text-center p-2 text-[10px] leading-tight uppercase font-sans">
                  Official Seal<br/>SHU 2026<br/>ADMISSION
                </div>
                <button onClick={() => window.print()} className="text-[#8B1A1A] flex items-center gap-2 font-bold uppercase text-xs hover:underline">
                  <Printer className="w-4 h-4" /> 打印并离线存档
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const DiplomaSection = () => {
  const [name, setName] = useState('')
  const [isIssued, setIsIssued] = useState(false)

  return (
    <div className="space-y-12 py-10">
      <div className="max-w-2xl">
        <SectionTitle>Certification</SectionTitle>
        <p className="text-xl font-medium mb-6 text-[#1B2A4E]">通过数千小时的室内实践获得的权威认可。一张纸，定义你的生活方式。</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <input 
            type="text" 
            placeholder="证书姓名"
            className="flex-1 border-2 border-[#1B2A4E] px-4 py-3 font-mono outline-none bg-[#FCFAF2]"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <CrimsonButton onClick={() => name && setIsIssued(true)}>
            申领荣誉学位
          </CrimsonButton>
        </div>
      </div>

      {isIssued && (
        <div className="bg-[#1B2A4E] text-white p-12 md:p-20 text-center space-y-10 border-[16px] border-double border-[#8B1A1A] shadow-2xl animate-in zoom-in-95 duration-500 relative">
          <div className="absolute inset-0 border-4 border-[#C5A059] pointer-events-none m-2"></div>
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Stay at Home University</h3>
          <p className="text-lg tracking-widest font-mono text-[#C5A059]">ESTABLISHED BY NECESSITY, 2026</p>
          <div className="space-y-4">
            <p className="text-xl italic font-serif">Be it known that</p>
            <h4 className="text-3xl md:text-5xl font-bold underline decoration-[#8B1A1A] underline-offset-8 uppercase">{name}</h4>
          </div>
          <p className="max-w-xl mx-auto text-lg leading-relaxed font-serif text-zinc-300">
            在经历了无数次与外卖员的默契交接及对沙发弹性的深度测试后，特授予此学位以表彰其在 <strong>Master of Inactivity</strong> 领域的杰出贡献。
          </p>
          <div className="text-2xl md:text-3xl font-black uppercase tracking-widest border-y-2 border-[#8B1A1A] py-4 inline-block px-10 text-white">
            室内久坐荣誉硕士
          </div>
          <div className="flex justify-between items-center px-10 pt-10 text-[10px] font-mono uppercase text-zinc-400">
            <span>Chancellor: Sofa King</span>
            <span>Est. Date: 2026.02.06</span>
          </div>
        </div>
      )}
    </div>
  )
}

const CourseCatalog = () => (
  <div className="py-10">
    <SectionTitle>Course Catalog</SectionTitle>
    <div className="grid gap-px bg-[#1B2A4E] border-2 border-[#1B2A4E]">
      {COURSES.map(course => (
        <div key={course.id} className="bg-white p-6 group hover:bg-[#FCFAF2] transition-colors">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="text-xs font-black font-mono px-2 py-1 bg-[#8B1A1A] text-white">{course.id}</span>
              <h4 className="text-xl font-bold uppercase text-[#1B2A4E]">{course.title}</h4>
              <p className="text-zinc-600 max-w-2xl text-sm">{course.desc}</p>
            </div>
            <div className="text-right border-l-2 border-[#1B2A4E]/10 pl-4">
              <span className="text-2xl font-black text-[#1B2A4E]">{course.credits}</span>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8B1A1A]">Credits</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const OnlineLearning = () => (
  <div className="py-10">
    <SectionTitle>Online Lectures</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {VIDEO_LECTURES.map((video, idx) => (
        <div key={idx} className="border-2 border-[#1B2A4E] p-6 hover:translate-y-[-4px] transition-transform bg-white shadow-[8px_8px_0px_0px_rgba(27,42,78,1)]">
          <div className="aspect-video bg-zinc-100 mb-4 flex items-center justify-center relative overflow-hidden group">
            <PlayCircle className="w-16 h-16 text-[#8B1A1A] group-hover:scale-110 transition-transform" />
            <div className="absolute bottom-2 right-2 bg-[#1B2A4E] text-white text-[10px] px-2 py-1 font-mono uppercase">HD 4K</div>
          </div>
          <h4 className="text-md font-bold uppercase mb-1 text-[#1B2A4E] leading-tight">{video.title}</h4>
          <div className="flex justify-between items-center text-[10px] font-bold font-mono uppercase text-[#8B1A1A]">
            <span>{video.instructor}</span>
            <span>{video.duration}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
)

// --- 主页面布局 ---

export default function SHUUI() {
  const [activeTab, setActiveTab] = useState('admission')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const tabs = [
    { id: 'admission', label: 'Admission', icon: FileText },
    { id: 'diploma', label: 'Diploma', icon: Award },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'online', label: 'Online', icon: PlayCircle },
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF2] text-[#1B2A4E] font-sans selection:bg-[#8B1A1A] selection:text-white">
      {/* 顶部导航 */}
      <header className="border-b-4 border-[#1B2A4E] sticky top-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => setActiveTab('admission')}
            >
              <div className="bg-[#1B2A4E] p-2 group-hover:bg-[#8B1A1A] transition-colors">
                 <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter leading-none text-[#1B2A4E]">SHU</span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#8B1A1A]">Stay at Home University</span>
              </div>
            </div>

            {/* 桌面导航 */}
            <nav className="hidden lg:flex gap-1 h-full">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 font-bold uppercase tracking-widest text-xs transition-all border-b-4 h-full flex items-center ${
                    activeTab === tab.id 
                    ? 'border-[#8B1A1A] bg-[#FCFAF2] text-[#8B1A1A]' 
                    : 'border-transparent hover:border-zinc-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center border-b-2 border-[#1B2A4E] pb-1">
                 <Search className="w-4 h-4 mr-2" />
                 <input type="text" placeholder="SEARCH" className="bg-transparent outline-none text-xs font-bold placeholder:text-[#1B2A4E]/30 w-24" />
              </div>
              <button 
                className="lg:hidden p-2 text-[#1B2A4E]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 移动端菜单 */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-24 px-6 space-y-4 animate-in slide-in-from-right duration-300">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setIsMenuOpen(false); }}
              className="w-full text-left text-3xl font-black uppercase tracking-tighter py-4 border-b-2 border-[#FCFAF2] text-[#1B2A4E] hover:text-[#8B1A1A]"
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* 内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh]">
        {activeTab === 'admission' && <AdmissionSection />}
        {activeTab === 'diploma' && <DiplomaSection />}
        {activeTab === 'courses' && <CourseCatalog />}
        {activeTab === 'online' && <OnlineLearning />}
      </main>

      {/* 页脚 */}
      <footer className="bg-[#1B2A4E] text-white py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2">
                   <GraduationCap className="w-6 h-6 text-[#1B2A4E]" />
                </div>
                <h3 className="text-4xl font-black tracking-tighter">SHU</h3>
              </div>
              <p className="text-zinc-400 font-medium text-sm leading-relaxed max-w-md">
                Stay at Home University (居家蹲大学) 成立于 2026 年（即将到来）。我们不仅是一所学校，更是一种生活姿态。通过 Gemini AI 的加持，我们让每一个懒散的灵魂都能获得学术级的认可。
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm text-[#8B1A1A]">Campus Links</h4>
              <ul className="space-y-2 text-zinc-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer">Academic Bed Policy</li>
                <li className="hover:text-white cursor-pointer">Pajama Compliance</li>
                <li className="hover:text-white cursor-pointer">Sofa Ergonomics</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm text-[#8B1A1A]">Contact Us</h4>
              <p className="text-zinc-400 text-sm font-medium">
                No Physical Office. <br />
                Signal via Wi-Fi only.
              </p>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-zinc-800 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500 text-center">
            © 2026 Stay at Home University. Powered by Gemini AI & Pure Laziness.
          </div>
        </div>
      </footer>
    </div>
  )
}
