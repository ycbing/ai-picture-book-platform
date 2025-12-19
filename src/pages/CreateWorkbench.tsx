// src/pages/CreateWorkbench.tsx
import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Card, Tag, Input, Progress } from '@/components/ui'
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  BookOpen,
  Palette,
  Download,
  Plus,
  Minus,
  Trash2,
  RefreshCw,
  GripVertical,
  Check,
  Wand2,
  Share2,
  Volume2,
  Printer,
  Globe,
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Edit3,
  Copy,
  ChevronUp,
  ChevronDown,
  Loader2,
  Image,
  Type,
  Layers,
  Settings,
  Eye,
  Heart,
  Send,
  X,
  AlertCircle,
} from 'lucide-react'

// ============================================
// Types
// ============================================
interface StoryPage {
  id: string
  pageNumber: number
  text: string
  imageUrl?: string
  imageStatus: 'pending' | 'generating' | 'completed' | 'error'
}

interface StoryConfig {
  prompt: string
  ageGroup: string
  theme: string
  style: string
  characterDesc: string
}

// ============================================
// Main Component
// ============================================
const CreateWorkbench: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [storyConfig, setStoryConfig] = useState<StoryConfig>({
    prompt: '',
    ageGroup: '',
    theme: '',
    style: '',
    characterDesc: '',
  })
  const [pages, setPages] = useState<StoryPage[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const steps = [
    { number: 1, title: '构思', icon: Lightbulb, description: '输入创意' },
    { number: 2, title: '故事板', icon: BookOpen, description: '编辑脚本' },
    { number: 3, title: '视觉化', icon: Palette, description: '生成插画' },
    { number: 4, title: '导出', icon: Download, description: '分享作品' },
  ]

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return storyConfig.prompt.length > 0
      case 2:
        return pages.length > 0 && pages.every(p => p.text.length > 0)
      case 3:
        return pages.every(p => p.imageStatus === 'completed')
      default:
        return true
    }
  }

  const handleNext = () => {
    if (currentStep === 1) {
      // 模拟生成故事大纲
      generateStoryOutline()
    }
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const generateStoryOutline = () => {
    setIsGenerating(true)
    // 模拟 AI 生成
    setTimeout(() => {
      const mockPages: StoryPage[] = [
        { id: '1', pageNumber: 1, text: '在一片宁静的森林深处，住着一只名叫毛毛的小熊。每年冬天，所有的熊都会冬眠，但毛毛却有一个小秘密...', imageUrl: '', imageStatus: 'pending' },
        { id: '2', pageNumber: 2, text: '"我不想睡觉！"毛毛对妈妈说，"冬天一定有很多好玩的事情，我想去看看！"', imageUrl: '', imageStatus: 'pending' },
        { id: '3', pageNumber: 3, text: '熊妈妈温柔地笑了笑："好吧，勇敢的小熊，去探索吧，但要记得穿暖和哦。"', imageUrl: '', imageStatus: 'pending' },
        { id: '4', pageNumber: 4, text: '毛毛裹上厚厚的围巾，踏出了温暖的树洞。哇！外面的世界变成了白色的童话王国！', imageUrl: '', imageStatus: 'pending' },
        { id: '5', pageNumber: 5, text: '他遇到了正在堆雪人的小兔子。"你好！我是毛毛，我可以和你一起玩吗？"', imageUrl: '', imageStatus: 'pending' },
        { id: '6', pageNumber: 6, text: '小兔子惊讶地说："一只不冬眠的熊？太酷了！来，我们一起滑雪吧！"', imageUrl: '', imageStatus: 'pending' },
        { id: '7', pageNumber: 7, text: '毛毛度过了最快乐的冬天，他学会了滑雪、打雪仗，还交到了很多新朋友。', imageUrl: '', imageStatus: 'pending' },
        { id: '8', pageNumber: 8, text: '春天来了，毛毛回到树洞，给刚醒来的妈妈讲述他的冬日冒险。"明年，我还要做一只不冬眠的熊！"', imageUrl: '', imageStatus: 'pending' },
      ]
      setPages(mockPages)
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark">
      {/* Header */}
      <WorkbenchHeader currentStep={currentStep} steps={steps} />

      {/* Progress Bar */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-lg border-b border-text-primary/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <StepProgress currentStep={currentStep} steps={steps} />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentStep === 1 && (
          <Step1Ideation
            config={storyConfig}
            setConfig={setStoryConfig}
            isGenerating={isGenerating}
          />
        )}
        {currentStep === 2 && (
          <Step2Storyboard
            pages={pages}
            setPages={setPages}
          />
        )}
        {currentStep === 3 && (
          <Step3Visualization
            pages={pages}
            setPages={setPages}
            config={storyConfig}
            setConfig={setStoryConfig}
          />
        )}
        {currentStep === 4 && (
          <Step4Publish pages={pages} config={storyConfig} />
        )}
      </main>

      {/* Footer Navigation */}
      <div className="sticky bottom-0 bg-white/80 backdrop-blur-lg border-t border-text-primary/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              上一步
            </Button>

            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <span>自动保存于 10:32</span>
              <Check className="w-4 h-4 text-candy-mint" />
            </div>

            <Button
              onClick={handleNext}
              disabled={!canProceed() || isGenerating}
              rightIcon={
                isGenerating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : currentStep === 4 ? (
                  <Share2 className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )
              }
            >
              {isGenerating
                ? '生成中...'
                : currentStep === 1
                ? '生成大纲'
                : currentStep === 2
                ? '确认脚本'
                : currentStep === 3
                ? '完成生成'
                : '分享作品'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// Workbench Header
// ============================================
interface WorkbenchHeaderProps {
  currentStep: number
  steps: { number: number; title: string; icon: React.FC<{ className?: string }>; description: string }[]
}

const WorkbenchHeader: React.FC<WorkbenchHeaderProps> = ({ currentStep, steps }) => {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-text-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-text-secondary hover:text-candy-pink transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-text-primary/10" />
            <div>
              <h1 className="font-display font-semibold text-text-primary">
                创作新绘本
              </h1>
              <p className="text-xs text-text-tertiary">
                {steps[currentStep - 1].description}
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              保存草稿
            </Button>
            <Button variant="ghost" size="sm" leftIcon={<Eye className="w-4 h-4" />}>
              预览
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

// ============================================
// Step Progress
// ============================================
interface StepProgressProps {
  currentStep: number
  steps: { number: number; title: string; icon: React.FC<{ className?: string }>; description: string }[]
}

const StepProgress: React.FC<StepProgressProps> = ({ currentStep, steps }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          {/* Step Item */}
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
                step.number < currentStep
                  ? 'bg-candy-mint text-white'
                  : step.number === currentStep
                  ? 'bg-gradient-dream text-white shadow-kawaii-pink'
                  : 'bg-text-primary/10 text-text-tertiary'
              )}
            >
              {step.number < currentStep ? (
                <Check className="w-5 h-5" />
              ) : (
                <step.icon className="w-5 h-5" />
              )}
            </div>
            <div className="hidden md:block">
              <p
                className={cn(
                  'font-medium text-sm',
                  step.number === currentStep ? 'text-candy-pink' : 'text-text-secondary'
                )}
              >
                {step.title}
              </p>
            </div>
          </div>

          {/* Connector */}
          {index < steps.length - 1 && (
            <div className="flex-1 mx-4">
              <div
                className={cn(
                  'h-0.5 rounded-full transition-all duration-500',
                  step.number < currentStep ? 'bg-candy-mint' : 'bg-text-primary/10'
                )}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

// ============================================
// Step 1: Ideation
// ============================================
interface Step1Props {
  config: StoryConfig
  setConfig: React.Dispatch<React.SetStateAction<StoryConfig>>
  isGenerating: boolean
}

const Step1Ideation: React.FC<Step1Props> = ({ config, setConfig, isGenerating }) => {
  const ageGroups = [
    { id: '0-3', label: '0-3岁', emoji: '👶' },
    { id: '3-6', label: '3-6岁', emoji: '💒' },
    { id: '6-9', label: '6-9岁', emoji: '🧒' },
    { id: '9-12', label: '9-12岁', emoji: '👦' },
  ]

  const themes = [
    { id: 'courage', label: '勇气', emoji: '🦁', color: 'pink' },
    { id: 'friendship', label: '友谊', emoji: '🤝', color: 'mint' },
    { id: 'family', label: '亲情', emoji: '💕', color: 'peach' },
    { id: 'habit', label: '好习惯', emoji: '⭐', color: 'lemon' },
    { id: 'nature', label: '自然', emoji: '🌿', color: 'mint' },
    { id: 'adventure', label: '冒险', emoji: '🗺️', color: 'lavender' },
    { id: 'emotion', label: '情绪', emoji: '🎭', color: 'sky' },
    { id: 'science', label: '科学', emoji: '🔬', color: 'lavender' },
  ]

  const promptSuggestions = [
    '一只不想冬眠的小熊',
    '害怕黑暗的小星星',
    '学会分享的小刺猬',
    '勇敢看牙医的小兔子',
    '找不到妈妈的小企鹅',
    '不想吃蔬菜的小恐龙',
  ]

  return (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      {/* Main Card */}
      <Card className="p-8 md:p-12">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-dream flex items-center justify-center">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-2">
            今天想讲一个什么故事？
          </h2>
          <p className="text-text-secondary">
            输入你的创意，AI 会帮你展开成完整的绘本故事
          </p>
        </div>

        {/* Main Input */}
        <div className="mb-8">
          <div className="relative">
            <textarea
              value={config.prompt}
              onChange={(e) => setConfig({ ...config, prompt: e.target.value })}
              placeholder="例如：一只不想冬眠的小熊，想要看看冬天的世界..."
              className={cn(
                'w-full min-h-[120px] p-4 pr-12',
                'bg-white border-2 border-text-primary/10',
                'rounded-kawaii-xl',
                'text-lg text-text-primary',
                'placeholder:text-text-tertiary',
                'transition-all duration-200',
                'hover:border-candy-pink-light',
                'focus:outline-none focus:border-candy-pink',
                'focus:shadow-[0_0_0_4px_rgba(255,143,171,0.15)]',
                'resize-none'
              )}
            />
            <div className="absolute right-4 bottom-4">
              <Sparkles className="w-5 h-5 text-candy-pink/40" />
            </div>
          </div>

          {/* Suggestions */}
          <div className="mt-4">
            <p className="text-sm text-text-tertiary mb-2">💡 试试这些灵感：</p>
            <div className="flex flex-wrap gap-2">
              {promptSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setConfig({ ...config, prompt: suggestion })}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm',
                    'bg-candy-pink/10 text-candy-pink-dark',
                    'hover:bg-candy-pink/20 transition-colors duration-200'
                  )}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Age Group */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-text-secondary mb-3">
            适合年龄
          </label>
          <div className="grid grid-cols-4 gap-3">
            {ageGroups.map((age) => (
              <button
                key={age.id}
                onClick={() => setConfig({ ...config, ageGroup: age.id })}
                className={cn(
                  'p-4 rounded-kawaii-lg border-2 transition-all duration-200',
                  'flex flex-col items-center gap-2',
                  config.ageGroup === age.id
                    ? 'border-candy-pink bg-candy-pink/10 shadow-kawaii-pink'
                    : 'border-text-primary/10 hover:border-candy-pink-light hover:bg-candy-pink/5'
                )}
              >
                <span className="text-2xl">{age.emoji}</span>
                <span className="text-sm font-medium text-text-primary">{age.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            故事主题（可多选）
          </label>
          <div className="grid grid-cols-4 gap-3">
            {themes.map((theme) => {
              const isSelected = config.theme.includes(theme.id)
              return (
                <button
                  key={theme.id}
                  onClick={() => {
                    const themes = config.theme.split(',').filter(Boolean)
                    if (isSelected) {
                      setConfig({
                        ...config,
                        theme: themes.filter((t) => t !== theme.id).join(','),
                      })
                    } else {
                      setConfig({
                        ...config,
                        theme: [...themes, theme.id].join(','),
                      })
                    }
                  }}
                  className={cn(
                    'p-3 rounded-kawaii-lg border-2 transition-all duration-200',
                    'flex flex-col items-center gap-1',
                    isSelected
                      ? 'border-candy-pink bg-candy-pink/10'
                      : 'border-text-primary/10 hover:border-candy-pink-light hover:bg-candy-pink/5'
                  )}
                >
                  <span className="text-xl">{theme.emoji}</span>
                  <span className="text-xs font-medium text-text-primary">{theme.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Card>

      {/* Tips */}
      <div className="mt-6 p-4 rounded-kawaii-lg bg-candy-lemon/10 flex items-start gap-3">
        <Wand2 className="w-5 h-5 text-candy-lemon-dark flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-text-primary mb-1">创作小贴士</p>
          <p className="text-sm text-text-secondary">
            描述越具体，AI 生成的故事越精彩！试着加入主角的特点、想要传达的道理等细节。
          </p>
        </div>
      </div>

      {/* Loading Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-cream/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-dream flex items-center justify-center animate-pulse">
              <Sparkles className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
              AI 正在构思故事...
            </h3>
            <p className="text-text-secondary">
              正在为你编织一个精彩的故事 ✨
            </p>
            <div className="mt-6 flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-candy-pink animate-bounce-loading"
                  style={{ animationDelay: `${i * 0.16}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ============================================
// Step 2: Storyboard
// ============================================
interface Step2Props {
  pages: StoryPage[]
  setPages: React.Dispatch<React.SetStateAction<StoryPage[]>>
}

const Step2Storyboard: React.FC<Step2Props> = ({ pages, setPages }) => {
  const [selectedPage, setSelectedPage] = useState(0)

  const updatePageText = (id: string, text: string) => {
    setPages(pages.map((p) => (p.id === id ? { ...p, text } : p)))
  }

  const addPage = (afterIndex: number) => {
    const newPage: StoryPage = {
      id: Date.now().toString(),
      pageNumber: afterIndex + 2,
      text: '',
      imageUrl: '',
      imageStatus: 'pending',
    }
    const newPages = [...pages]
    newPages.splice(afterIndex + 1, 0, newPage)
    // 重新编号
    setPages(newPages.map((p, i) => ({ ...p, pageNumber: i + 1 })))
  }

  const deletePage = (id: string) => {
    if (pages.length <= 1) return
    const newPages = pages.filter((p) => p.id !== id).map((p, i) => ({ ...p, pageNumber: i + 1 }))
    setPages(newPages)
    if (selectedPage >= newPages.length) {
      setSelectedPage(newPages.length - 1)
    }
  }

  const movePage = (fromIndex: number, direction: 'up' | 'down') => {
    const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1
    if (toIndex < 0 || toIndex >= pages.length) return
    const newPages = [...pages]
    ;[newPages[fromIndex], newPages[toIndex]] = [newPages[toIndex], newPages[fromIndex]]
    setPages(newPages.map((p, i) => ({ ...p, pageNumber: i + 1 })))
    setSelectedPage(toIndex)
  }

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
          调整你的故事脚本 📝
        </h2>
        <p className="text-text-secondary">
          AI 为您生成了 {pages.length} 页故事，您可以自由修改文字或增减页数
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left: Page List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-text-secondary">
              故事页面 ({pages.length})
            </span>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => addPage(pages.length - 1)}
            >
              添加页面
            </Button>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {pages.map((page, index) => (
              <div
                key={page.id}
                onClick={() => setSelectedPage(index)}
                className={cn(
                  'group p-4 rounded-kawaii-lg border-2 cursor-pointer transition-all duration-200',
                  selectedPage === index
                    ? 'border-candy-pink bg-candy-pink/5 shadow-kawaii-md'
                    : 'border-text-primary/10 hover:border-candy-pink-light bg-white'
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Drag Handle & Number */}
                  <div className="flex flex-col items-center gap-1">
                    <GripVertical className="w-4 h-4 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
                        selectedPage === index
                          ? 'bg-candy-pink text-white'
                          : 'bg-text-primary/10 text-text-secondary'
                      )}
                    >
                      {page.pageNumber}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-primary line-clamp-3">
                      {page.text || '点击编辑此页内容...'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        movePage(index, 'up')
                      }}
                      disabled={index === 0}
                      className="p-1 rounded hover:bg-text-primary/10 disabled:opacity-30"
                    >
                      <ChevronUp className="w-4 h-4 text-text-secondary" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        movePage(index, 'down')
                      }}
                      disabled={index === pages.length - 1}
                      className="p-1 rounded hover:bg-text-primary/10 disabled:opacity-30"
                    >
                      <ChevronDown className="w-4 h-4 text-text-secondary" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deletePage(page.id)
                      }}
                      disabled={pages.length <= 1}
                      className="p-1 rounded hover:bg-error/10 disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4 text-error" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Editor & Preview */}
        <div className="lg:col-span-3">
          <Card className="p-6 sticky top-40">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-dream flex items-center justify-center text-white font-semibold">
                  {pages[selectedPage]?.pageNumber}
                </div>
                <span className="font-medium text-text-primary">
                  第 {pages[selectedPage]?.pageNumber} 页
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  AI 重写
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Copy className="w-4 h-4" />}
                >
                  复制
                </Button>
              </div>
            </div>

            {/* Text Editor */}
            <div className="mb-6">
              <textarea
                value={pages[selectedPage]?.text || ''}
                onChange={(e) => updatePageText(pages[selectedPage]?.id, e.target.value)}
                placeholder="在这里编辑这一页的故事内容..."
                className={cn(
                  'w-full min-h-[200px] p-4',
                  'bg-cream/50 border-2 border-text-primary/10',
                  'rounded-kawaii-lg',
                  'text-text-primary leading-relaxed',
                  'placeholder:text-text-tertiary',
                  'transition-all duration-200',
                  'focus:outline-none focus:border-candy-pink focus:bg-white',
                  'resize-none'
                )}
              />
              <div className="flex items-center justify-between mt-2 text-xs text-text-tertiary">
                <span>{pages[selectedPage]?.text.length || 0} 字</span>
                <span>建议每页 50-100 字</span>
              </div>
            </div>

            {/* Preview */}
            <div>
              <p className="text-sm font-medium text-text-secondary mb-3">排版预览</p>
              <div className="aspect-[4/3] rounded-kawaii-lg bg-gradient-to-br from-candy-pink/10 to-candy-lavender/10 p-6 flex items-center justify-center">
                <div className="text-center max-w-xs">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/50 flex items-center justify-center">
                    <Image className="w-10 h-10 text-text-tertiary" />
                  </div>
                  <p className="text-text-primary text-sm leading-relaxed">
                    {pages[selectedPage]?.text || '预览区域'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => addPage(selectedPage)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                在后面插入页
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ============================================
// Step 3: Visualization
// ============================================
interface Step3Props {
  pages: StoryPage[]
  setPages: React.Dispatch<React.SetStateAction<StoryPage[]>>
  config: StoryConfig
  setConfig: React.Dispatch<React.SetStateAction<StoryConfig>>
}

const Step3Visualization: React.FC<Step3Props> = ({ pages, setPages, config, setConfig }) => {
  const [selectedPage, setSelectedPage] = useState(0)
  const [isGeneratingAll, setIsGeneratingAll] = useState(false)

  const styles = [
    { id: 'watercolor', label: '水彩绘本', emoji: '🎨', preview: 'from-candy-pink/30 to-candy-peach/30' },
    { id: 'cartoon', label: '卡通风格', emoji: '🖼️', preview: 'from-candy-sky/30 to-candy-mint/30' },
    { id: 'japanese', label: '日系治愈', emoji: '🌸', preview: 'from-candy-pink/30 to-candy-lavender/30' },
    { id: '3d', label: '3D 皮克斯', emoji: '✨', preview: 'from-candy-lavender/30 to-candy-sky/30' },
    { id: 'flat', label: '扁平插画', emoji: '📐', preview: 'from-candy-mint/30 to-candy-lemon/30' },
    { id: 'sketch', label: '手绘素描', emoji: '✏️', preview: 'from-text-primary/10 to-text-primary/20' },
  ]

  const generateSingleImage = (pageId: string) => {
    setPages(pages.map((p) => (p.id === pageId ? { ...p, imageStatus: 'generating' } : p)))
    // 模拟生成
    setTimeout(() => {
      setPages(pages.map((p) => (p.id === pageId ? { ...p, imageStatus: 'completed', imageUrl: 'generated' } : p)))
    }, 2000 + Math.random() * 2000)
  }

  const generateAllImages = () => {
    setIsGeneratingAll(true)
    pages.forEach((page, index) => {
      setTimeout(() => {
        setPages((prev) =>
          prev.map((p) => (p.id === page.id ? { ...p, imageStatus: 'generating' } : p))
        )
        setTimeout(() => {
          setPages((prev) =>
            prev.map((p) => (p.id === page.id ? { ...p, imageStatus: 'completed', imageUrl: 'generated' } : p))
          )
          if (index === pages.length - 1) {
            setIsGeneratingAll(false)
          }
        }, 1500 + Math.random() * 1500)
      }, index * 800)
    })
  }

  const completedCount = pages.filter((p) => p.imageStatus === 'completed').length
  const generatingCount = pages.filter((p) => p.imageStatus === 'generating').length

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
            为故事赋予色彩 🎨
          </h2>
          <p className="text-text-secondary">
            选择画风，生成精美插画
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-text-secondary">
            已完成 {completedCount}/{pages.length} 页
          </div>
          <Button
            onClick={generateAllImages}
            disabled={isGeneratingAll || completedCount === pages.length}
            leftIcon={
              isGeneratingAll ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )
            }
          >
            {isGeneratingAll ? '生成中...' : '全部生成'}
          </Button>
        </div>
      </div>

      {/* Progress */}
      {(isGeneratingAll || generatingCount > 0) && (
        <div className="mb-6 p-4 rounded-kawaii-lg bg-candy-lemon/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">
              正在生成第 {pages.findIndex((p) => p.imageStatus === 'generating') + 1} 页插画...
            </span>
            <span className="text-sm text-text-secondary">
              {completedCount}/{pages.length}
            </span>
          </div>
          <Progress value={(completedCount / pages.length) * 100} color="pink" />
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Thumbnails */}
        <div className="lg:col-span-2">
          <p className="text-sm font-medium text-text-secondary mb-3">页面列表</p>
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
            {pages.map((page, index) => (
              <button
                key={page.id}
                onClick={() => setSelectedPage(index)}
                className={cn(
                  'w-full aspect-[3/4] rounded-kawaii-md border-2 overflow-hidden transition-all duration-200',
                  'flex items-center justify-center relative',
                  selectedPage === index
                    ? 'border-candy-pink shadow-kawaii-pink'
                    : 'border-text-primary/10 hover:border-candy-pink-light'
                )}
              >
                {/* Background */}
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-br',
                    page.imageStatus === 'completed'
                      ? 'from-candy-mint/20 to-candy-sky/20'
                      : 'from-candy-pink/10 to-candy-lavender/10'
                  )}
                />

                {/* Status */}
                {page.imageStatus === 'generating' && (
                  <Loader2 className="w-6 h-6 text-candy-pink animate-spin relative z-10" />
                )}
                {page.imageStatus === 'completed' && (
                  <Check className="w-6 h-6 text-candy-mint relative z-10" />
                )}
                {page.imageStatus === 'pending' && (
                  <span className="text-2xl relative z-10">📄</span>
                )}

                {/* Page Number */}
                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white/80 flex items-center justify-center text-xs font-medium text-text-primary">
                  {page.pageNumber}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Main Preview */}
        <div className="lg:col-span-6">
          <Card className="p-6">
            {/* Preview Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-medium text-text-primary">
                第 {pages[selectedPage]?.pageNumber} 页
              </span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-kawaii-md hover:bg-text-primary/5">
                  <ZoomOut className="w-4 h-4 text-text-secondary" />
                </button>
                <button className="p-2 rounded-kawaii-md hover:bg-text-primary/5">
                  <ZoomIn className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
            </div>

            {/* Main Image Area */}
            <div className="aspect-[4/3] rounded-kawaii-xl overflow-hidden bg-gradient-to-br from-candy-pink/10 to-candy-lavender/10 relative">
              {pages[selectedPage]?.imageStatus === 'generating' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/50 flex items-center justify-center mb-4">
                    <Loader2 className="w-10 h-10 text-candy-pink animate-spin" />
                  </div>
                  <p className="text-text-secondary">正在生成插画...</p>
                  <p className="text-sm text-text-tertiary mt-1">预计需要 10-20 秒</p>
                </div>
              ) : pages[selectedPage]?.imageStatus === 'completed' ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-candy-mint/20 to-candy-sky/20">
                  <div className="text-center">
                    <span className="text-8xl mb-4 block">🖼️</span>
                    <p className="text-text-secondary">插画已生成</p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Image className="w-16 h-16 text-text-tertiary mb-4" />
                  <p className="text-text-secondary mb-4">点击生成此页插画</p>
                  <Button
                    size="sm"
                    onClick={() => generateSingleImage(pages[selectedPage]?.id)}
                    leftIcon={<Sparkles className="w-4 h-4" />}
                  >
                    生成插画
                  </Button>
                </div>
              )}
            </div>

            {/* Text Preview */}
            <div className="mt-4 p-4 rounded-kawaii-lg bg-cream/50">
              <p className="text-text-primary text-sm leading-relaxed">
                {pages[selectedPage]?.text}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-4 flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => generateSingleImage(pages[selectedPage]?.id)}
                leftIcon={<RefreshCw className="w-4 h-4" />}
                disabled={pages[selectedPage]?.imageStatus === 'generating'}
              >
                重新生成
              </Button>
              <Button variant="ghost" size="sm" leftIcon={<Edit3 className="w-4 h-4" />}>
                局部修改
              </Button>
            </div>
          </Card>
        </div>

        {/* Right: Style Controls */}
        <div className="lg:col-span-4 space-y-6">
          {/* Style Selection */}
          <Card className="p-5">
            <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              画风选择
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setConfig({ ...config, style: style.id })}
                  className={cn(
                    'p-3 rounded-kawaii-lg border-2 transition-all duration-200',
                    'flex flex-col items-center gap-2',
                    config.style === style.id
                      ? 'border-candy-pink bg-candy-pink/10'
                      : 'border-text-primary/10 hover:border-candy-pink-light'
                  )}
                >
                  <div
                    className={cn(
                      'w-12 h-12 rounded-kawaii-md bg-gradient-to-br flex items-center justify-center',
                      style.preview
                    )}
                  >
                    <span className="text-xl">{style.emoji}</span>
                  </div>
                  <span className="text-xs font-medium text-text-primary">{style.label}</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Character Settings */}
          <Card className="p-5">
            <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" />
              主角设定
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-2">主角描述</label>
                <Input
                  placeholder="例如：棕色毛发的小熊，戴红色围巾"
                  value={config.characterDesc}
                  onChange={(e) => setConfig({ ...config, characterDesc: e.target.value })}
                />
              </div>
              <div className="p-3 rounded-kawaii-md bg-candy-mint/10 flex items-start gap-2">
                <Check className="w-4 h-4 text-candy-mint flex-shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary">
                  角色一致性技术已启用，确保主角在每页保持相同外观
                </p>
              </div>
            </div>
          </Card>

          {/* Advanced Settings */}
          <Card className="p-5">
            <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              高级设置
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">背景复杂度</span>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 rounded-full text-xs bg-candy-pink/10 text-candy-pink">
                    简洁
                  </button>
                  <button className="px-3 py-1 rounded-full text-xs text-text-tertiary hover:bg-text-primary/5">
                    丰富
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">色彩饱和度</span>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 rounded-full text-xs text-text-tertiary hover:bg-text-primary/5">
                    柔和
                  </button>
                  <button className="px-3 py-1 rounded-full text-xs bg-candy-pink/10 text-candy-pink">
                    鲜艳
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

// 需要导入 Users 图标
const Users: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

// ============================================
// Step 4: Publish
// ============================================
interface Step4Props {
  pages: StoryPage[]
  config: StoryConfig
}

const Step4Publish: React.FC<Step4Props> = ({ pages, config }) => {
  const [currentPreviewPage, setCurrentPreviewPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)

  const flipPage = (direction: 'next' | 'prev') => {
    if (isFlipping) return
    setIsFlipping(true)
    setTimeout(() => {
      if (direction === 'next' && currentPreviewPage < pages.length - 1) {
        setCurrentPreviewPage(currentPreviewPage + 1)
      } else if (direction === 'prev' && currentPreviewPage > 0) {
        setCurrentPreviewPage(currentPreviewPage - 1)
      }
      setIsFlipping(false)
    }, 300)
  }

  const exportOptions = [
    {
      id: 'pdf',
      icon: Download,
      title: '下载 PDF',
      description: '高清打印版，适合装订成册',
      color: 'pink',
    },
    {
      id: 'audio',
      icon: Volume2,
      title: '生成配音',
      description: 'AI 朗读，让故事更生动',
      color: 'lavender',
    },
    {
      id: 'print',
      icon: Printer,
      title: '印刷服务',
      description: '专业印刷，送货上门',
      color: 'mint',
    },
    {
      id: 'share',
      icon: Globe,
      title: '公开发布',
      description: '分享到社区，获得点赞',
      color: 'sky',
    },
  ]

  return (
    <div className="animate-fade-in-up">
      {/* Success Header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-candy-mint to-candy-sky flex items-center justify-center animate-bounce-in">
          <Check className="w-10 h-10 text-white" />
        </div>
        <h2 className="font-display text-3xl font-bold text-text-primary mb-2">
          完成啦！🎉
        </h2>
        <p className="text-text-secondary text-lg">
          您的绘本已就绪，支持导出 PDF 或分享链接
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Book Preview */}
        <div>
          <Card className="p-6">
            <h3 className="font-medium text-text-primary mb-4">绘本预览</h3>

            {/* Book Container */}
            <div className="relative">
              {/* Book */}
              <div
                className={cn(
                  'aspect-[3/4] rounded-kawaii-xl overflow-hidden shadow-kawaii-xl',
                  'bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20',
                  'transition-transform duration-300',
                  isFlipping && 'scale-95'
                )}
              >
                {/* Page Content */}
                <div className="h-full flex flex-col">
                  {/* Image Area */}
                  <div className="flex-1 flex items-center justify-center p-6">
                    <span className="text-7xl">
                      {['🐻', '❄️', '🧣', '⛄', '🐰', '⛷️', '🎿', '🌸'][currentPreviewPage] || '📖'}
                    </span>
                  </div>

                  {/* Text Area */}
                  <div className="p-6 bg-white/80">
                    <p className="text-text-primary text-sm leading-relaxed text-center">
                      {pages[currentPreviewPage]?.text}
                    </p>
                  </div>

                  {/* Page Number */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-text-tertiary">
                    {currentPreviewPage + 1} / {pages.length}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <button
                onClick={() => flipPage('prev')}
                disabled={currentPreviewPage === 0}
                className={cn(
                  'absolute left-2 top-1/2 -translate-y-1/2',
                  'w-10 h-10 rounded-full bg-white shadow-kawaii-md',
                  'flex items-center justify-center',
                  'text-text-secondary hover:text-candy-pink',
                  'disabled:opacity-30 disabled:cursor-not-allowed',
                  'transition-all duration-200'
                )}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => flipPage('next')}
                disabled={currentPreviewPage === pages.length - 1}
                className={cn(
                  'absolute right-2 top-1/2 -translate-y-1/2',
                  'w-10 h-10 rounded-full bg-white shadow-kawaii-md',
                  'flex items-center justify-center',
                  'text-text-secondary hover:text-candy-pink',
                  'disabled:opacity-30 disabled:cursor-not-allowed',
                  'transition-all duration-200'
                )}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Page Dots */}
            <div className="flex justify-center gap-1.5 mt-4">
              {pages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPreviewPage(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all duration-200',
                    index === currentPreviewPage
                      ? 'w-6 bg-candy-pink'
                      : 'bg-text-primary/20 hover:bg-text-primary/40'
                  )}
                />
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button variant="ghost" size="sm" leftIcon={<Play className="w-4 h-4" />}>
                自动播放
              </Button>
              <Button variant="ghost" size="sm" leftIcon={<RotateCcw className="w-4 h-4" />}>
                重新开始
              </Button>
            </div>
          </Card>
        </div>

        {/* Right: Export Options */}
        <div className="space-y-6">
          {/* Export Options */}
          <Card className="p-6">
            <h3 className="font-medium text-text-primary mb-4">导出选项</h3>
            <div className="grid grid-cols-2 gap-4">
              {exportOptions.map((option) => {
                const colorStyles: Record<string, string> = {
                  pink: 'from-candy-pink/20 to-candy-peach/20 hover:from-candy-pink/30 hover:to-candy-peach/30',
                  lavender: 'from-candy-lavender/20 to-candy-pink/20 hover:from-candy-lavender/30 hover:to-candy-pink/30',
                  mint: 'from-candy-mint/20 to-candy-sky/20 hover:from-candy-mint/30 hover:to-candy-sky/30',
                  sky: 'from-candy-sky/20 to-candy-lavender/20 hover:from-candy-sky/30 hover:to-candy-lavender/30',
                }
                return (
                  <button
                    key={option.id}
                    className={cn(
                      'p-4 rounded-kawaii-xl text-left transition-all duration-200',
                      'bg-gradient-to-br',
                      colorStyles[option.color],
                      'hover:shadow-kawaii-md hover:-translate-y-0.5'
                    )}
                  >
                    <option.icon className="w-6 h-6 text-text-primary mb-3" />
                    <h4 className="font-medium text-text-primary mb-1">{option.title}</h4>
                    <p className="text-xs text-text-secondary">{option.description}</p>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Share */}
          <Card className="p-6">
            <h3 className="font-medium text-text-primary mb-4">分享给家人</h3>
            <div className="flex gap-3">
              <Input
                value="https://bindream.app/book/abc123"
                readOnly
                className="flex-1"
              />
              <Button leftIcon={<Copy className="w-4 h-4" />}>
                复制
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm text-text-secondary">分享到：</span>
              <div className="flex gap-2">
                {['微信', '朋友圈', 'QQ'].map((platform) => (
                  <button
                    key={platform}
                    className="px-3 py-1.5 rounded-full text-xs bg-text-primary/5 text-text-secondary hover:bg-candy-pink/10 hover:text-candy-pink transition-colors"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Stats */}
          <Card className="p-6 bg-gradient-to-br from-candy-lemon/10 to-candy-mint/10">
            <h3 className="font-medium text-text-primary mb-4">创作统计</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-display text-2xl font-bold text-text-primary">{pages.length}</p>
                <p className="text-xs text-text-secondary">总页数</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-text-primary">
                  {pages.reduce((acc, p) => acc + p.text.length, 0)}
                </p>
                <p className="text-xs text-text-secondary">总字数</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-text-primary">3:42</p>
                <p className="text-xs text-text-secondary">创作用时</p>
              </div>
            </div>
          </Card>

          {/* Feedback */}
          <div className="text-center p-4 rounded-kawaii-lg bg-candy-pink/5">
            <p className="text-sm text-text-secondary mb-3">喜欢这次创作体验吗？</p>
            <div className="flex justify-center gap-2">
              {['😍', '😊', '😐', '😕'].map((emoji) => (
                <button
                  key={emoji}
                  className="w-10 h-10 rounded-full bg-white shadow-kawaii-sm hover:shadow-kawaii-md hover:scale-110 transition-all duration-200 text-xl"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateWorkbench
