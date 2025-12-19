// src/pages/LibraryPage.tsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Card, Tag, Input } from '@/components/ui'
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  MoreHorizontal,
  Play,
  Edit3,
  Trash2,
  Share2,
  Download,
  Copy,
  Heart,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  FolderOpen,
} from 'lucide-react'

interface Book {
  id: string
  title: string
  emoji: string
  status: 'draft' | 'completed'
  createdAt: string
  updatedAt: string
  pageCount: number
  views: number
  likes: number
}

const LibraryPage: React.FC = () => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filter, setFilter] = useState<'all' | 'draft' | 'completed'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // 模拟数据
  const books: Book[] = [
    { id: '1', title: '小熊的冬日冒险', emoji: '🐻', status: 'completed', createdAt: '2024-01-15', updatedAt: '2小时前', pageCount: 8, views: 234, likes: 45 },
    { id: '2', title: '勇敢的小恐龙', emoji: '🦕', status: 'draft', createdAt: '2024-01-14', updatedAt: '昨天', pageCount: 6, views: 0, likes: 0 },
    { id: '3', title: '彩虹桥的秘密', emoji: '🌈', status: 'draft', createdAt: '2024-01-12', updatedAt: '3天前', pageCount: 4, views: 0, likes: 0 },
    { id: '4', title: '小兔子学分享', emoji: '🐰', status: 'completed', createdAt: '2024-01-10', updatedAt: '5天前', pageCount: 10, views: 567, likes: 89 },
    { id: '5', title: '星星的愿望', emoji: '⭐', status: 'completed', createdAt: '2024-01-08', updatedAt: '1周前', pageCount: 8, views: 123, likes: 23 },
    { id: '6', title: '森林音乐会', emoji: '🎵', status: 'completed', createdAt: '2024-01-05', updatedAt: '2周前', pageCount: 12, views: 890, likes: 156 },
  ]

  const filteredBooks = books.filter((book) => {
    if (filter !== 'all' && book.status !== filter) return false
    if (searchQuery && !book.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const stats = {
    total: books.length,
    completed: books.filter((b) => b.status === 'completed').length,
    draft: books.filter((b) => b.status === 'draft').length,
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary">
            我的绘本
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            共 {stats.total} 本绘本，{stats.completed} 本已完成，{stats.draft} 本草稿
          </p>
        </div>
        <Button
          onClick={() => navigate('/create')}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          创作新绘本
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索绘本..."
            className={cn(
              'w-full pl-10 pr-4 py-2.5',
              'bg-white border border-text-primary/10 rounded-kawaii-lg',
              'text-text-primary placeholder:text-text-tertiary',
              'focus:outline-none focus:border-candy-pink'
            )}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: '全部' },
            { id: 'completed', label: '已完成' },
            { id: 'draft', label: '草稿' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={cn(
                'px-4 py-2 rounded-kawaii-md text-sm font-medium transition-all',
                filter === tab.id
                  ? 'bg-candy-pink text-white'
                  : 'bg-white text-text-secondary hover:bg-candy-pink/10'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* View Mode */}
        <div className="flex items-center border border-text-primary/10 rounded-kawaii-md overflow-hidden bg-white">
          <button
            onClick={() => setViewMode('grid')}
            className={cn(
              'p-2.5 transition-colors',
              viewMode === 'grid' ? 'bg-candy-pink/10 text-candy-pink' : 'text-text-secondary'
            )}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              'p-2.5 transition-colors',
              viewMode === 'list' ? 'bg-candy-pink/10 text-candy-pink' : 'text-text-secondary'
            )}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Books Grid/List */}
      {filteredBooks.length === 0 ? (
        <Card className="p-12 text-center">
          <FolderOpen className="w-16 h-16 mx-auto text-text-tertiary mb-4" />
          <h3 className="font-semibold text-text-primary mb-2">暂无绘本</h3>
          <p className="text-text-secondary mb-6">开始创作你的第一本绘本吧！</p>
          <Button onClick={() => navigate('/create')} leftIcon={<Plus className="w-4 h-4" />}>
            创作新绘本
          </Button>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredBooks.map((book) => (
            <BookGridCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredBooks.map((book) => (
            <BookListCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  )
}

// Grid Card Component
const BookGridCard: React.FC<{ book: Book }> = ({ book }) => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Card className="overflow-hidden group hover:shadow-kawaii-lg transition-all duration-300">
      {/* Cover */}
      <div
        className="aspect-[3/4] bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20 flex items-center justify-center relative cursor-pointer"
        onClick={() => book.status === 'completed' ? navigate(`/read/${book.id}`) : navigate(`/edit/${book.id}`)}
      >
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
          {book.emoji}
        </span>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <Tag color={book.status === 'completed' ? 'mint' : 'lemon'} className="text-[10px]">
            {book.status === 'completed' ? '已完成' : '草稿'}
          </Tag>
        </div>

        {/* Menu Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setShowMenu(!showMenu)
          }}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreHorizontal className="w-4 h-4 text-text-secondary" />
        </button>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            size="sm"
            className="text-xs"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/read/${book.id}`)
            }}
            leftIcon={<Play className="w-3 h-3" />}
          >
            阅读
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="text-xs bg-white/20 text-white border-white/30"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/edit/${book.id}`)
            }}
            leftIcon={<Edit3 className="w-3 h-3" />}
          >
            编辑
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-medium text-text-primary truncate">{book.title}</h3>
        <div className="flex items-center justify-between mt-2 text-xs text-text-tertiary">
          <span>{book.pageCount} 页</span>
          <span>{book.updatedAt}</span>
        </div>
        {book.status === 'completed' && (
          <div className="flex items-center gap-3 mt-2 text-xs text-text-tertiary">
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" /> {book.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3" /> {book.likes}
            </span>
          </div>
        )}
      </div>
    </Card>
  )
}

// List Card Component
const BookListCard: React.FC<{ book: Book }> = ({ book }) => {
  const navigate = useNavigate()

  return (
    <Card className="p-4 hover:shadow-kawaii-md transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Cover */}
        <div className="w-16 h-20 rounded-kawaii-md bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20 flex items-center justify-center flex-shrink-0">
          <span className="text-3xl">{book.emoji}</span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-text-primary truncate">{book.title}</h3>
            <Tag color={book.status === 'completed' ? 'mint' : 'lemon'} className="text-[10px]">
              {book.status === 'completed' ? '已完成' : '草稿'}
            </Tag>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-text-tertiary">
            <span>{book.pageCount} 页</span>
            <span>更新于 {book.updatedAt}</span>
            {book.status === 'completed' && (
              <>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" /> {book.views}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3" /> {book.likes}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => navigate(`/read/${book.id}`)}
            leftIcon={<Play className="w-4 h-4" />}
          >
            阅读
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => navigate(`/edit/${book.id}`)}
            leftIcon={<Edit3 className="w-4 h-4" />}
          >
            编辑
          </Button>
          <Button size="sm" variant="ghost">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default LibraryPage
