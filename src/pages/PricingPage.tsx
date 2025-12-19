// src/pages/PricingPage.tsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Button, Card, Tag } from '@/components/ui'
import {
  Sparkles,
  Check,
  X,
  Crown,
  Zap,
  Star,
  Gift,
  Shield,
  Headphones,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Download,
  Palette,
  Users,
  Printer,
  Infinity,
  Clock,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  Heart,
  Gem,
  Rocket,
  Package,
  BadgeCheck,
  Mail,
  Phone,
} from 'lucide-react'

// ============================================
// Main Component
// ============================================
const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark">
      {/* Header */}
      <PricingHeader />

      {/* Hero Section */}
      <PricingHero billingCycle={billingCycle} setBillingCycle={setBillingCycle} />

      {/* Pricing Cards */}
      <PricingCards billingCycle={billingCycle} />

      {/* Feature Comparison */}
      <FeatureComparison />

      {/* Testimonials */}
      <PricingTestimonials />

      {/* FAQ */}
      <FAQSection />

      {/* CTA Section */}
      <FinalCTA />

      {/* Footer */}
      <PricingFooter />
    </div>
  )
}

// ============================================
// Header
// ============================================
const PricingHeader: React.FC = () => {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-text-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-text-primary">
              绘梦工坊
            </span>
          </Link>

          {/* Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#pricing" className="text-text-secondary hover:text-candy-pink transition-colors">
              价格方案
            </a>
            <a href="#compare" className="text-text-secondary hover:text-candy-pink transition-colors">
              功能对比
            </a>
            <a href="#faq" className="text-text-secondary hover:text-candy-pink transition-colors">
              常见问题
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
              返回首页
            </Button>
            <Button size="sm" onClick={() => navigate('/create')}>
              开始创作
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

// ============================================
// Hero Section
// ============================================
interface PricingHeroProps {
  billingCycle: 'monthly' | 'yearly'
  setBillingCycle: (cycle: 'monthly' | 'yearly') => void
}

const PricingHero: React.FC<PricingHeroProps> = ({ billingCycle, setBillingCycle }) => {
  return (
    <section className="pt-16 pb-8 text-center relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 left-20 w-64 h-64 bg-candy-pink/10 rounded-full blur-3xl" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-candy-lavender/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-candy-lemon/20 text-candy-lemon-dark text-sm font-medium mb-6">
          <Gift className="w-4 h-4" />
          限时优惠：年付享 8 折
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
          选择适合你的
          <span className="bg-gradient-to-r from-candy-pink to-candy-lavender bg-clip-text text-transparent">
            创作方案
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
          无论是偶尔创作还是深度使用，我们都有适合你的方案。
          <br />
          所有付费方案均支持 7 天无理由退款。
        </p>

        {/* Billing Toggle */}
        <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-white shadow-kawaii-sm">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={cn(
              'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
              billingCycle === 'monthly'
                ? 'bg-gradient-dream text-white shadow-kawaii-pink'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            月付
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={cn(
              'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative',
              billingCycle === 'yearly'
                ? 'bg-gradient-dream text-white shadow-kawaii-pink'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            年付
            <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-candy-mint text-white text-[10px] font-bold">
              省20%
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

// ============================================
// Pricing Cards
// ============================================
interface PricingCardsProps {
  billingCycle: 'monthly' | 'yearly'
}

const PricingCards: React.FC<PricingCardsProps> = ({ billingCycle }) => {
  const navigate = useNavigate()

  const plans = [
    {
      id: 'free',
      name: '免费体验',
      description: '适合偶尔创作的家庭',
      icon: Zap,
      color: 'mint',
      price: { monthly: 0, yearly: 0 },
      period: '永久免费',
      popular: false,
      cta: '免费开始',
      ctaVariant: 'secondary' as const,
      features: [
        { text: '每日 1 本绘本额度', included: true },
        { text: '基础画风（3种）', included: true },
        { text: '标准分辨率导出', included: true },
        { text: '社区分享功能', included: true },
        { text: '无限生成', included: false },
        { text: '高清 PDF 导出', included: false },
        { text: '角色一致性技术', included: false },
        { text: '专属客服支持', included: false },
      ],
    },
    {
      id: 'pro',
      name: '亲子畅享版',
      description: '最受欢迎的家庭创作方案',
      icon: Crown,
      color: 'pink',
      price: { monthly: 39, yearly: 31 },
      period: billingCycle === 'yearly' ? '/月（年付）' : '/月',
      popular: true,
      cta: '开启 7 天免费试用',
      ctaVariant: 'primary' as const,
      features: [
        { text: '无限绘本生成', included: true, highlight: true },
        { text: '全部画风（10+种）', included: true, highlight: true },
        { text: '高清 PDF 导出', included: true },
        { text: '角色一致性技术', included: true, highlight: true },
        { text: 'AI 配音功能', included: true },
        { text: '去除水印', included: true },
        { text: '优先生成队列', included: true },
        { text: '专属客服支持', included: true },
      ],
    },
    {
      id: 'max',
      name: '实体书定制版',
      description: '把故事变成真正的书',
      icon: Gem,
      color: 'lavender',
      price: { monthly: 99, yearly: 79 },
      period: billingCycle === 'yearly' ? '/月（年付）' : '/月',
      popular: false,
      cta: '联系我们',
      ctaVariant: 'secondary' as const,
      features: [
        { text: '包含亲子畅享版全部功能', included: true },
        { text: '每月 2 本实体书印刷', included: true, highlight: true },
        { text: '精装硬壳装订', included: true },
        { text: '全国包邮配送', included: true },
        { text: '专属封面设计', included: true },
        { text: '家庭多账号共享', included: true },
        { text: '1对1 创作指导', included: true, highlight: true },
        { text: 'API 接口访问', included: true },
      ],
    },
  ]

  const colorStyles: Record<string, { gradient: string; shadow: string; badge: string }> = {
    mint: {
      gradient: 'from-candy-mint to-candy-sky',
      shadow: 'shadow-[0_8px_30px_rgba(134,239,172,0.3)]',
      badge: 'bg-candy-mint',
    },
    pink: {
      gradient: 'from-candy-pink to-candy-lavender',
      shadow: 'shadow-[0_8px_30px_rgba(255,143,171,0.3)]',
      badge: 'bg-candy-pink',
    },
    lavender: {
      gradient: 'from-candy-lavender to-candy-sky',
      shadow: 'shadow-[0_8px_30px_rgba(199,171,255,0.3)]',
      badge: 'bg-candy-lavender',
    },
  }

  return (
    <section id="pricing" className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, index) => {
            const styles = colorStyles[plan.color]
            const price = billingCycle === 'yearly' ? plan.price.yearly : plan.price.monthly
            const originalPrice = billingCycle === 'yearly' ? plan.price.monthly : null

            return (
              <div
                key={plan.id}
                className={cn(
                  'relative rounded-kawaii-2xl bg-white overflow-hidden',
                  'transition-all duration-500',
                  plan.popular
                    ? cn('md:-mt-4 md:mb-4 scale-[1.02] z-10', styles.shadow)
                    : 'shadow-kawaii-md hover:shadow-kawaii-lg hover:-translate-y-1'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0">
                    <div className={cn('py-2 text-center text-white text-sm font-medium bg-gradient-to-r', styles.gradient)}>
                      <Star className="w-4 h-4 inline mr-1" />
                      最受欢迎
                    </div>
                  </div>
                )}

                <div className={cn('p-8', plan.popular && 'pt-14')}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div
                        className={cn(
                          'w-12 h-12 rounded-kawaii-lg mb-4',
                          'bg-gradient-to-br flex items-center justify-center',
                          styles.gradient
                        )}
                      >
                        <plan.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-text-primary">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-text-secondary mt-1">
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-bold text-text-primary">
                        ¥{price}
                      </span>
                      {originalPrice && originalPrice !== price && (
                        <span className="text-lg text-text-tertiary line-through">
                          ¥{originalPrice}
                        </span>
                      )}
                      <span className="text-text-secondary text-sm">
                        {plan.period}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && plan.price.yearly > 0 && (
                      <p className="text-sm text-candy-mint mt-1">
                        年付总计 ¥{plan.price.yearly * 12}，节省 ¥{(plan.price.monthly - plan.price.yearly) * 12}
                      </p>
                    )}
                  </div>

                  {/* CTA */}
                  <Button
                    variant={plan.ctaVariant}
                    className={cn(
                      'w-full mb-8',
                      plan.popular && 'bg-gradient-to-r from-candy-pink to-candy-lavender hover:opacity-90'
                    )}
                    onClick={() => plan.id === 'max' ? null : navigate('/create')}
                  >
                    {plan.cta}
                  </Button>

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <div
                        key={i}
                        className={cn(
                          'flex items-start gap-3',
                          !feature.included && 'opacity-40'
                        )}
                      >
                        {feature.included ? (
                          <div className={cn('w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0', styles.badge)}>
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-text-primary/10 flex items-center justify-center flex-shrink-0">
                            <X className="w-3 h-3 text-text-tertiary" />
                          </div>
                        )}
                        <span
                          className={cn(
                            'text-sm',
                            feature.included ? 'text-text-primary' : 'text-text-tertiary',
                            feature.highlight && 'font-medium'
                          )}
                        >
                          {feature.text}
                          {feature.highlight && (
                            <Sparkles className="w-3 h-3 inline ml-1 text-candy-pink" />
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-candy-mint" />
            <span>7天无理由退款</span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-candy-mint" />
            <span>安全支付保障</span>
          </div>
          <div className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-candy-mint" />
            <span>专属客服支持</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// Feature Comparison
// ============================================
const FeatureComparison: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  const categories = [
    {
      name: '创作功能',
      features: [
        { name: '每日创作额度', free: '1本/天', pro: '无限', max: '无限' },
        { name: '可用画风数量', free: '3种', pro: '10+种', max: '10+种' },
        { name: '角色一致性技术', free: false, pro: true, max: true },
        { name: 'AI 智能续写', free: true, pro: true, max: true },
        { name: '自定义角色设定', free: false, pro: true, max: true },
      ],
    },
    {
      name: '导出功能',
      features: [
        { name: '导出分辨率', free: '标准', pro: '高清', max: '超高清' },
        { name: 'PDF 导出', free: '带水印', pro: '无水印', max: '无水印' },
        { name: 'AI 配音', free: false, pro: true, max: true },
        { name: '视频导出', free: false, pro: true, max: true },
      ],
    },
    {
      name: '实体书服务',
      features: [
        { name: '实体书印刷', free: false, pro: '付费加购', max: '2本/月' },
        { name: '精装硬壳', free: false, pro: false, max: true },
        { name: '专属封面设计', free: false, pro: false, max: true },
        { name: '全国包邮', free: false, pro: false, max: true },
      ],
    },
    {
      name: '服务支持',
      features: [
        { name: '客服响应', free: '48小时', pro: '24小时', max: '1小时' },
        { name: '1对1创作指导', free: false, pro: false, max: true },
        { name: '优先生成队列', free: false, pro: true, max: true },
        { name: 'API 接口', free: false, pro: false, max: true },
      ],
    },
  ]

  const visibleCategories = isExpanded ? categories : categories.slice(0, 2)

  return (
    <section id="compare" className="py-16 bg-white/50">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">
            功能详细对比
          </h2>
          <p className="text-text-secondary">
            了解每个方案的具体功能差异
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-kawaii-2xl shadow-kawaii-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-4 gap-4 p-6 bg-gradient-to-r from-candy-pink/5 to-candy-lavender/5 border-b border-text-primary/5">
            <div className="font-medium text-text-secondary">功能</div>
            <div className="text-center">
              <span className="font-semibold text-text-primary">免费版</span>
            </div>
            <div className="text-center">
              <span className="font-semibold text-candy-pink">亲子畅享版</span>
              <Tag color="pink" className="ml-2 text-[10px]">推荐</Tag>
            </div>
            <div className="text-center">
              <span className="font-semibold text-candy-lavender">实体书定制版</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-text-primary/5">
            {visibleCategories.map((category, catIndex) => (
              <div key={catIndex}>
                {/* Category Header */}
                <div className="px-6 py-3 bg-text-primary/[0.02]">
                  <span className="font-medium text-text-primary">{category.name}</span>
                </div>
                {/* Features */}
                {category.features.map((feature, featIndex) => (
                  <div
                    key={featIndex}
                    className="grid grid-cols-4 gap-4 px-6 py-4 hover:bg-candy-pink/[0.02] transition-colors"
                  >
                    <div className="text-sm text-text-secondary">{feature.name}</div>
                    <div className="text-center">
                      <FeatureValue value={feature.free} />
                    </div>
                    <div className="text-center">
                      <FeatureValue value={feature.pro} highlight />
                    </div>
                    <div className="text-center">
                      <FeatureValue value={feature.max} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Expand Button */}
          {!isExpanded && (
            <div className="p-4 text-center border-t border-text-primary/5">
              <Button
                variant="ghost"
                onClick={() => setIsExpanded(true)}
                rightIcon={<ChevronDown className="w-4 h-4" />}
              >
                查看全部功能对比
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const FeatureValue: React.FC<{ value: boolean | string; highlight?: boolean }> = ({
  value,
  highlight,
}) => {
  if (typeof value === 'boolean') {
    return value ? (
      <div className={cn('w-6 h-6 rounded-full mx-auto flex items-center justify-center', highlight ? 'bg-candy-pink' : 'bg-candy-mint')}>
        <Check className="w-4 h-4 text-white" />
      </div>
    ) : (
      <div className="w-6 h-6 rounded-full mx-auto bg-text-primary/10 flex items-center justify-center">
        <X className="w-4 h-4 text-text-tertiary" />
      </div>
    )
  }
  return (
    <span className={cn('text-sm', highlight ? 'font-medium text-candy-pink' : 'text-text-primary')}>
      {value}
    </span>
  )
}

// ============================================
// Testimonials
// ============================================
const PricingTestimonials: React.FC = () => {
  const testimonials = [
    {
      content: '升级Pro版后，角色一致性功能太棒了！女儿终于能认出每一页的小兔子了。',
      author: '乐乐妈妈',
      plan: '亲子畅享版',
      avatar: '👩',
    },
    {
      content: '实体书印刷质量超出预期，送给孩子当生日礼物，她开心坏了！',
      author: '小明爸爸',
      plan: '实体书定制版',
      avatar: '👨',
    },
    {
      content: '免费版就够我们偶尔创作了，等孩子大一点再考虑升级。',
      author: '糖糖奶奶',
      plan: '免费版',
      avatar: '👵',
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">
            听听用户怎么说
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-candy-lemon text-candy-lemon" />
                ))}
              </div>
              <p className="text-text-primary mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-dream flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <span className="font-medium text-text-primary">{testimonial.author}</span>
                </div>
                <Tag color="pink" className="text-[10px]">{testimonial.plan}</Tag>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// FAQ Section
// ============================================
const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: '创作的绘本版权归谁？',
      answer: '您创作的绘本版权完全归您所有。您可以自由使用、分享、打印您的作品。我们不会在未经您许可的情况下使用您的创作内容。',
    },
    {
      question: '可以将绘本用于商业用途吗？',
      answer: '免费版用户创作的内容仅限个人使用。Pro版和Max版用户可以将创作内容用于商业用途，包括但不限于出版、销售等。如有大规模商业需求，建议联系我们获取企业授权。',
    },
    {
      question: '实体书的印刷质量如何？',
      answer: '我们采用专业儿童绘本印刷标准，使用环保大豆油墨、300g铜版纸内页、精装硬壳封面。每本书都经过严格质检，确保色彩还原度和耐用性。',
    },
    {
      question: '7天免费试用是怎么回事？',
      answer: 'Pro版支持7天免费试用，试用期间可体验全部功能。试用结束前我们会提醒您，如不满意可随时取消，不会产生任何费用。',
    },
    {
      question: '如何取消订阅或申请退款？',
      answer: '您可以随时在账户设置中取消订阅，取消后当前计费周期内仍可使用。如需退款，付款后7天内可申请全额退款，我们会在3个工作日内处理。',
    },
    {
      question: '角色一致性技术是什么？',
      answer: '这是我们的核心技术，能确保您设定的角色在绘本的每一页都保持相同的外貌特征。解决了传统AI绘图中角色"变脸"的问题，让故事更连贯。',
    },
    {
      question: '支持哪些支付方式？',
      answer: '我们支持微信支付、支付宝、银联卡等主流支付方式。企业用户还可以申请对公转账。',
    },
    {
      question: '可以多人共享一个账号吗？',
      answer: '免费版和Pro版为单用户账号。Max版支持家庭共享，最多可绑定5个家庭成员账号，共享所有权益。',
    },
  ]

  return (
    <section id="faq" className="py-16 bg-gradient-to-b from-candy-pink/5 to-transparent">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <Tag color="lavender" className="mb-4">
            <HelpCircle className="w-3 h-3 mr-1" />
            常见问题
          </Tag>
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">
            还有疑问？
          </h2>
          <p className="text-text-secondary">
            以下是用户最常问的问题，如果没有找到答案，欢迎联系我们
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                'bg-white rounded-kawaii-xl overflow-hidden',
                'border border-text-primary/5',
                'transition-all duration-300',
                openIndex === index ? 'shadow-kawaii-md' : 'shadow-kawaii-sm'
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-medium text-text-primary pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-text-secondary flex-shrink-0 transition-transform duration-300',
                    openIndex === index && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                )}
              >
                <div className="px-6 pb-5 text-text-secondary leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-text-secondary mb-4">还有其他问题？</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="secondary"
              leftIcon={<MessageCircle className="w-4 h-4" />}
            >
              在线客服
            </Button>
            <Button
              variant="ghost"
              leftIcon={<Mail className="w-4 h-4" />}
            >
              发送邮件
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// Final CTA
// ============================================
const FinalCTA: React.FC = () => {
  const navigate = useNavigate()

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative bg-gradient-to-r from-candy-pink via-candy-lavender to-candy-sky rounded-kawaii-2xl p-12 text-center overflow-hidden">
          {/* Decorations */}
          <div className="absolute top-4 left-8 text-4xl animate-gentle-wobble">✨</div>
          <div className="absolute top-8 right-12 text-3xl animate-gentle-wobble" style={{ animationDelay: '0.5s' }}>🎨</div>
          <div className="absolute bottom-6 left-12 text-3xl animate-gentle-wobble" style={{ animationDelay: '1s' }}>📚</div>
          <div className="absolute bottom-4 right-8 text-4xl animate-gentle-wobble" style={{ animationDelay: '0.3s' }}>💝</div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
            准备好开始创作了吗？
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto relative z-10">
            加入 50,000+ 个家庭，一起用 AI 创作独一无二的亲子故事
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Button
              size="lg"
              className="bg-white text-candy-pink hover:bg-white/90 shadow-kawaii-xl"
              onClick={() => navigate('/create')}
              rightIcon={<Rocket className="w-5 h-5" />}
            >
              免费开始创作
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-white border-white/30 hover:bg-white/10"
              leftIcon={<Phone className="w-5 h-5" />}
            >
              预约演示
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// Footer
// ============================================
const PricingFooter: React.FC = () => {
  return (
    <footer className="py-8 border-t border-text-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-tertiary">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-kawaii-sm bg-gradient-dream flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span>© 2024 绘梦工坊. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-candy-pink transition-colors">用户协议</a>
            <a href="#" className="hover:text-candy-pink transition-colors">隐私政策</a>
            <a href="#" className="hover:text-candy-pink transition-colors">儿童隐私保护</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default PricingPage
