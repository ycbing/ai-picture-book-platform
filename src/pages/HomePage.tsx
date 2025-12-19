// src/pages/HomePage.tsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Card, Tag, Avatar, Progress } from '@/components/ui'
import {
  Plus,
  Sparkles,
  BookOpen,
  Clock,
  TrendingUp,
  Heart,
  Eye,
  ChevronRight,
  Play,
  Edit3,
  Star,
  Zap,
  Gift,
  ArrowRight,
} from 'lucide-react'

const HomePage: React.FC = () => {
  const navigate = useNavigate()

  // 模拟数据
  const recentBooks = [
    { id: '1', title: '小熊的冬日冒险', emoji: '🐻', progress: 100, updatedAt: '2小时前' },
    { id: '2', title: '勇敢的小恐龙', emoji: '🦕', progress: 75, updatedAt: '昨天' },
    { id: '3', title: '彩虹桥的秘密', emoji: '🌈', progress: 30, updatedAt: '3天前' },
  ]

  const recommendedBooks = [
    { id: '1', title: '小兔子的牙齿', author: '乐乐妈妈', emoji: '🐰', likes: 234 },
    { id: '2', title: '太空漫游记', author: '星星爸爸', emoji: '🚀', likes: 189 },
    { id: '3', title: '森林音乐会', author: '童话王国', emoji: '🎵', likes: 156 },
    { id: '4', title: '海底探险家', author: '梦想绘本师', emoji: '🐠', likes: 142 },
  ]

  const stats = {
    totalBooks: 12,
    totalViews: 1234,
    totalLikes: 89,
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-2">
            欢迎回来，乐乐妈妈 👋
          </h1>
          <p className="text-text-secondary">
            今天想创作什么样的故事呢？
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => navigate('/create')}
          leftIcon={<Plus className="w-5 h-5" />}
          className="shadow-kawaii-pink"
        >
          创作新绘本
        </Button>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-3 gap-4">
        {[
          { label: '创作绘本', value: stats.totalBooks, icon: BookOpen, color: 'pink' },
          { label: '总浏览量', value: stats.totalViews, icon: Eye, color: 'mint' },
          { label: '获得喜欢', value: stats.totalLikes, icon: Heart, color: 'lavender' },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 md:p-6">
            <div className="flex items-center gap-3">
              <div className={cn(
                'w-10 h-10 rounded-kawaii-md flex items-center justify-center',
                stat.color === 'pink' && 'bg-candy-pink/10',
                stat.color === 'mint' && 'bg-candy-mint/10',
                stat.color === 'lavender' && 'bg-candy-lavender/10'
              )}>
                <stat.icon className={cn(
                  'w-5 h-5',
                  stat.color === 'pink' && 'text-candy-pink',
                  stat.color === 'mint' && 'text-candy-mint',
                  stat.color === 'lavender' && 'text-candy-lavender'
                )} />
              </div>
              <div>
                <p className="font-display text-xl md:text-2xl font-bold text-text-primary">
                  {stat.value}
                </p>
                <p className="text-xs text-text-tertiary">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* Recent Works */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            最近创作
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/app/library')}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            查看全部
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {recentBooks.map((book) => (
            <Card
              key={book.id}
              className="p-4 hover:shadow-kawaii-lg transition-all duration-300 cursor-pointer group"
              onClick={() => book.progress === 100 ? navigate(`/read/${book.id}`) : navigate(`/edit/${book.id}`)}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-20 rounded-kawaii-md bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20 flex items-center justify-center text-3xl flex-shrink-0">
                  {book.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate group-hover:text-candy-pink transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-xs text-text-tertiary mt-1">{book.updatedAt}</p>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-tertiary">
                        {book.progress === 100 ? '已完成' : '创作中'}
                      </span>
                      <span className="text-text-secondary">{book.progress}%</span>
                    </div>
                    <Progress value={book.progress} color={book.progress === 100 ? 'mint' : 'pink'} />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                {book.progress === 100 ? (
                  <>
                    <Button size="sm" variant="ghost" className="flex-1" leftIcon={<Play className="w-3 h-3" />}>
                      阅读
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1" leftIcon={<Edit3 className="w-3 h-3" />}>
                      编辑
                    </Button>
                  </>
                ) : (
                  <Button size="sm" className="flex-1" leftIcon={<Edit3 className="w-3 h-3" />}>
                    继续创作
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            社区精选
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/gallery')}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            探索更多
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommendedBooks.map((book) => (
            <Card
              key={book.id}
              className="overflow-hidden hover:shadow-kawaii-lg transition-all duration-300 cursor-pointer group"
              onClick={() => navigate(`/read/${book.id}`)}
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-candy-sky/20 to-candy-mint/20 flex items-center justify-center">
                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                  {book.emoji}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm text-text-primary truncate group-hover:text-candy-pink transition-colors">
                  {book.title}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-text-tertiary">{book.author}</span>
                  <span className="flex items-center gap-1 text-xs text-text-tertiary">
                    <Heart className="w-3 h-3" />
                    {book.likes}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Upgrade Banner */}
      <section>
        <Card className="p-6 bg-gradient-to-r from-candy-pink/10 via-candy-lavender/10 to-candy-sky/10 border-candy-pink/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-dream flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">解锁更多创作可能</h3>
                <p className="text-sm text-text-secondary">升级亲子畅享版，无限创作 + 角色一致性技术</p>
              </div>
            </div>
            <Button onClick={() => navigate('/pricing')} rightIcon={<ArrowRight className="w-4 h-4" />}>
              了解会员权益
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}

export default HomePage
