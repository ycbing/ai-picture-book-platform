// src/components/layout/MainLayout.tsx
import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Avatar } from '@/components/ui'
import {
  Sparkles,
  Home,
  BookOpen,
  Compass,
  Settings,
  Plus,
  Menu,
  X,
  LogOut,
  User,
  Crown,
  Bell,
  Search,
  ChevronRight,
} from 'lucide-react'

const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/app', icon: Home, label: '首页', exact: true },
    { path: '/app/library', icon: BookOpen, label: '我的绘本' },
    { path: '/app/explore', icon: Compass, label: '发现' },
    { path: '/app/settings', icon: Settings, label: '设置' },
  ]

  // 模拟用户数据
  const user = {
    name: '乐乐妈妈',
    email: 'lele@example.com',
    avatar: '',
    plan: 'pro',
    credits: 28,
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-text-primary/5 fixed h-full z-40">
        {/* Logo */}
        <div className="p-6 border-b border-text-primary/5">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-text-primary">
                绘梦工坊
              </h1>
              <p className="text-xs text-text-tertiary">AI 绘本创作</p>
            </div>
          </button>
        </div>

        {/* Create Button */}
        <div className="p-4">
          <Button
            className="w-full"
            onClick={() => navigate('/create')}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            创作新绘本
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2">
          {navItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path)

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-kawaii-lg mb-1',
                  'transition-all duration-200',
                  isActive
                    ? 'bg-candy-pink/10 text-candy-pink'
                    : 'text-text-secondary hover:bg-text-primary/5 hover:text-text-primary'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* User Credits */}
        <div className="p-4 mx-3 mb-3 rounded-kawaii-lg bg-gradient-to-r from-candy-lemon/20 to-candy-mint/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">本月剩余</span>
            <span className="text-sm font-semibold text-text-primary">{user.credits} 本</span>
          </div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-candy-mint to-candy-sky rounded-full"
              style={{ width: `${(user.credits / 30) * 100}%` }}
            />
          </div>
          {user.plan === 'free' && (
            <button
              onClick={() => navigate('/pricing')}
              className="mt-3 text-xs text-candy-pink hover:underline flex items-center gap-1"
            >
              <Crown className="w-3 h-3" />
              升级获取更多额度
            </button>
          )}
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-text-primary/5">
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-full flex items-center gap-3 p-2 rounded-kawaii-lg hover:bg-text-primary/5 transition-colors"
            >
              <Avatar fallback={user.name.charAt(0)} />
              <div className="flex-1 text-left">
                <p className="font-medium text-text-primary text-sm">{user.name}</p>
                <p className="text-xs text-text-tertiary flex items-center gap-1">
                  {user.plan === 'pro' && <Crown className="w-3 h-3 text-candy-pink" />}
                  {user.plan === 'pro' ? '亲子畅享版' : '免费版'}
                </p>
              </div>
              <ChevronRight className={cn('w-4 h-4 text-text-tertiary transition-transform', showUserMenu && 'rotate-90')} />
            </button>

            {/* User Menu Dropdown */}
            {showUserMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-kawaii-lg shadow-kawaii-lg border border-text-primary/5 overflow-hidden">
                <button
                  onClick={() => {
                    navigate('/app/settings')
                    setShowUserMenu(false)
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-text-primary/5 transition-colors"
                >
                  <User className="w-4 h-4 text-text-secondary" />
                  <span className="text-sm text-text-primary">个人资料</span>
                </button>
                <button
                  onClick={() => navigate('/pricing')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-text-primary/5 transition-colors"
                >
                  <Crown className="w-4 h-4 text-candy-pink" />
                  <span className="text-sm text-text-primary">升级会员</span>
                </button>
                <div className="border-t border-text-primary/5" />
                <button
                  onClick={() => navigate('/')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-error/5 transition-colors text-error"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">退出登录</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'lg:hidden fixed inset-y-0 left-0 w-72 bg-white z-50',
          'transform transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Close Button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-text-primary/10"
        >
          <X className="w-5 h-5 text-text-secondary" />
        </button>

        {/* Same content as desktop sidebar */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-text-primary">
              绘梦工坊
            </span>
          </div>
        </div>

        <div className="p-4">
          <Button
            className="w-full"
            onClick={() => {
              navigate('/create')
              setSidebarOpen(false)
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            创作新绘本
          </Button>
        </div>

        <nav className="px-3 py-2">
          {navItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path)

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-kawaii-lg mb-1',
                  'transition-all duration-200',
                  isActive
                    ? 'bg-candy-pink/10 text-candy-pink'
                    : 'text-text-secondary hover:bg-text-primary/5'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-cream/80 backdrop-blur-lg border-b border-text-primary/5">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-kawaii-md hover:bg-text-primary/10"
            >
              <Menu className="w-5 h-5 text-text-secondary" />
            </button>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                <input
                  type="text"
                  placeholder="搜索绘本..."
                  className={cn(
                    'w-full pl-10 pr-4 py-2',
                    'bg-white border border-text-primary/10 rounded-full',
                    'text-sm text-text-primary placeholder:text-text-tertiary',
                    'focus:outline-none focus:border-candy-pink'
                  )}
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-full hover:bg-text-primary/10">
                <Bell className="w-5 h-5 text-text-secondary" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-candy-pink rounded-full" />
              </button>
              <Button
                size="sm"
                onClick={() => navigate('/gallery')}
                variant="ghost"
              >
                绘本广场
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
