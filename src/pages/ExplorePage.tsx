// src/pages/ExplorePage.tsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Card, Tag } from '@/components/ui'
import {
  Sparkles,
  TrendingUp,
  Clock,
  Star,
  Heart,
  ChevronRight,
  Flame,
  Award,
  Users,
} from 'lucide-react'

const ExplorePage: React.FC = () => {
  const navigate = useNavigate()

  const featuredCollections = [
    { id: '1', title: '睡前故事精选', emoji: '🌙', count: 24, color: 'from-candy-lavender/30 to-candy-pink/30' },
    { id: '2', title: '勇气与冒险', emoji: '🦁', count: 18, color: 'from-candy-peach/30 to-candy-lemon/30' },
    { id: '3', title: '好习惯养成', emoji: '⭐', count: 32, color: 'from-candy-mint/30 to-candy-sky/30' },
    { id: '4', title: '自然科普', emoji: '🌿', count: 15, color: 'from-candy-sky/30 to-candy-mint/30' },
  ]

  const trendingBooks = [
    { id: '1', title: '小熊的冬日冒险', author: '乐乐妈妈', emoji: '🐻', likes: 1234, rank: 1 },
    { id: '2', title: '勇敢的小恐龙', author: '星星爸爸', emoji: '🦕', likes: 987, rank: 2 },
    { id: '3', title: '彩虹桥的秘密', author: '童话王国', emoji: '🌈', likes: 856, rank: 3 },
    { id: '4', title: '小兔子学分享', author: '梦想绘本师', emoji: '🐰', likes: 743, rank: 4 },
    { id: '5', title: '星星的愿望', author: '阳光妈妈', emoji: '⭐', likes: 698, rank: 5 },
  ]

  const topCreators = [
    { id: '1', name: '乐乐妈妈', books: 28, followers: 1234, emoji: '👩' },
    { id: '2', name: '星星爸爸', books: 22, followers: 987, emoji: '👨' },
    { id: '3', name: '童话王国', books: 45, followers: 2345, emoji: '🏰' },
  ]

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary">
            发现
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            探索社区精彩内容
          </p>
        </div>
        <Button
          onClick={() => navigate('/gallery')}
          rightIcon={<ChevronRight className="w-4 h-4" />}
        >
          绘本广场
        </Button>
      </div>

      {/* Featured Collections */}
      <section>
        <h2 className="font-display text-lg font-semibold text-text-primary mb-4">
          精选专题
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredCollections.map((collection) => (
            <Card
              key={collection.id}
              className={cn(
                'p-6 cursor-pointer hover:shadow-kawaii-lg transition-all duration-300',
                'bg-gradient-to-br',
                collection.color
              )}
              onClick={() => navigate('/gallery')}
            >
              <span className="text-4xl mb-3 block">{collection.emoji}</span>
              <h3 className="font-semibold text-text-primary">{collection.title}</h3>
              <p className="text-sm text-text-secondary mt-1">{collection.count} 本绘本</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-text-primary flex items-center gap-2">
            <Flame className="w-5 h-5 text-candy-peach" />
            热门榜单
          </h2>
          <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
            查看全部
          </Button>
        </div>
        <Card className="divide-y divide-text-primary/5">
          {trendingBooks.map((book) => (
            <div
              key={book.id}
              className="flex items-center gap-4 p-4 hover:bg-candy-pink/5 transition-colors cursor-pointer"
              onClick={() => navigate(`/read/${book.id}`)}
            >
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
                book.rank === 1 && 'bg-candy-lemon text-candy-lemon-dark',
                book.rank === 2 && 'bg-text-primary/10 text-text-secondary',
                book.rank === 3 && 'bg-candy-peach/50 text-candy-peach-dark',
                book.rank > 3 && 'bg-text-primary/5 text-text-tertiary'
              )}>
                {book.rank}
              </div>
              <div className="w-12 h-14 rounded-kawaii-md bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20 flex items-center justify-center text-2xl">
                {book.emoji}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-text-primary">{book.title}</h3>
                <p className="text-sm text-text-tertiary">{book.author}</p>
              </div>
              <div className="flex items-center gap-1 text-candy-pink">
                <Heart className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">{book.likes}</span>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* Top Creators */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-text-primary flex items-center gap-2">
            <Award className="w-5 h-5 text-candy-lemon" />
            创作达人
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {topCreators.map((creator) => (
            <Card key={creator.id} className="p-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-dream flex items-center justify-center text-3xl mb-4">
                {creator.emoji}
              </div>
              <h3 className="font-semibold text-text-primary">{creator.name}</h3>
              <div className="flex items-center justify-center gap-4 mt-3 text-sm text-text-secondary">
                <span>{creator.books} 作品</span>
                <span>{creator.followers} 粉丝</span>
              </div>
              <Button variant="secondary" size="sm" className="mt-4">
                关注
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ExplorePage
