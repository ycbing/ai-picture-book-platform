// src/pages/NotFoundPage.tsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { Home, ArrowLeft, Sparkles } from 'lucide-react'

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="text-[120px] md:text-[150px] animate-gentle-wobble">
            📚
          </div>
          <div className="absolute -top-4 -right-4 text-4xl animate-bounce-in">
            ❓
          </div>
        </div>

        {/* Text */}
        <h1 className="font-display text-4xl font-bold text-text-primary mb-4">
          哎呀，迷路了！
        </h1>
        <p className="text-text-secondary mb-8">
          这个页面好像不存在呢...
          <br />
          不如回去继续创作绘本吧！
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => navigate(-1)}
            variant="secondary"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            返回上一页
          </Button>
          <Button
            onClick={() => navigate('/')}
            leftIcon={<Home className="w-4 h-4" />}
          >
            回到首页
          </Button>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-text-primary/10">
          <p className="text-sm text-text-tertiary mb-4">或者试试这些：</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate('/create')}
              className="px-4 py-2 rounded-full bg-candy-pink/10 text-candy-pink text-sm hover:bg-candy-pink/20 transition-colors"
            >
              <Sparkles className="w-4 h-4 inline mr-1" />
              创作绘本
            </button>
            <button
              onClick={() => navigate('/gallery')}
              className="px-4 py-2 rounded-full bg-candy-mint/10 text-candy-mint-dark text-sm hover:bg-candy-mint/20 transition-colors"
            >
              绘本广场
            </button>
            <button
              onClick={() => navigate('/pricing')}
              className="px-4 py-2 rounded-full bg-candy-lavender/10 text-candy-lavender-dark text-sm hover:bg-candy-lavender/20 transition-colors"
            >
              会员方案
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
