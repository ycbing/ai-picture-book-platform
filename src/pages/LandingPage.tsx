// src/pages/LandingPage.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";
import { Button, Card, Tag } from "@/components/ui";
import {
  Sparkles,
  Play,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  Wand2,
  Palette,
  Users,
  Shield,
  BookOpen,
  Star,
  Heart,
  Zap,
  CheckCircle,
  ArrowRight,
  Quote,
  Twitter,
  Instagram,
  Youtube,
  Mail,
} from "lucide-react";

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Social Proof */}
      <SocialProofSection />

      {/* How it Works */}
      <HowItWorksSection />

      {/* Feature Highlights */}
      <FeatureHighlightsSection />

      {/* Gallery Preview */}
      <GalleryPreviewSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

// ============================================
// Navigation
// ============================================
const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-kawaii-sm"
          : "bg-transparent"
      )}
    >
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

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="features"
              className="text-text-secondary hover:text-candy-pink transition-colors"
            >
              功能特色
            </a>
            <a
              href="gallery"
              className="text-text-secondary hover:text-candy-pink transition-colors"
            >
              作品展示
            </a>
            <a
              href="pricing"
              className="text-text-secondary hover:text-candy-pink transition-colors"
            >
              价格方案
            </a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              登录
            </Button>
            <Button size="sm">免费开始</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// ============================================
// Hero Section
// ============================================
const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-candy-pink/10 rounded-full blur-3xl" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-candy-lavender/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-candy-mint/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="relative z-10 animate-fade-in-up">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Tag color="pink" icon={<Zap className="w-3 h-3" />}>
                零基础
              </Tag>
              <Tag color="mint" icon={<Sparkles className="w-3 h-3" />}>
                3分钟生成
              </Tag>
              <Tag color="lavender" icon={<Heart className="w-3 h-3" />}>
                亲子时光
              </Tag>
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">
              只需一句话，
              <br />
              <span className="bg-gradient-to-r from-candy-pink to-candy-lavender bg-clip-text text-transparent">
                把孩子的奇思妙想
              </span>
              <br />
              变成精美绘本
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-lg">
              专为亲子设计的 AI 共创工具，独一无二的睡前故事，从这里开始。
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="text-base"
              >
                立即免费创作
              </Button>
              <Button
                variant="ghost"
                size="lg"
                leftIcon={<Play className="w-5 h-5" />}
                className="text-base"
              >
                观看演示
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-candy-mint" />
                <span>无需信用卡</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-candy-mint" />
                <span>永久免费版可用</span>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative z-10">
            <BookPreviewAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};

// Book Preview Animation Component
const BookPreviewAnimation: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const pages = [
    {
      bg: "from-candy-pink/30 to-candy-peach/30",
      emoji: "🐰",
      text: "从前有一只勇敢的小兔子...",
    },
    {
      bg: "from-candy-mint/30 to-candy-sky/30",
      emoji: "🌲",
      text: "它住在一片神奇的森林里...",
    },
    {
      bg: "from-candy-lavender/30 to-candy-pink/30",
      emoji: "⭐",
      text: "每天晚上都会有星星来陪伴...",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % pages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      {/* Main Book */}
      <div className="relative w-full max-w-md mx-auto">
        {/* Book Shadow */}
        <div className="absolute inset-4 bg-text-primary/10 rounded-kawaii-2xl blur-2xl" />

        {/* Book Container */}
        <div className="relative bg-white rounded-kawaii-2xl shadow-kawaii-xl overflow-hidden">
          {/* Book Cover/Page */}
          <div
            className={cn(
              "aspect-[3/4] bg-gradient-to-br transition-all duration-700",
              pages[currentPage].bg
            )}
          >
            <div className="h-full flex flex-col items-center justify-center p-8">
              <span className="text-8xl mb-6 animate-gentle-wobble">
                {pages[currentPage].emoji}
              </span>
              <p className="text-center text-text-primary font-display text-xl">
                {pages[currentPage].text}
              </p>
            </div>
          </div>

          {/* Page Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  i === currentPage
                    ? "w-6 bg-candy-pink"
                    : "bg-text-primary/20 hover:bg-text-primary/40"
                )}
              />
            ))}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-candy-lemon rounded-full flex items-center justify-center shadow-kawaii-md animate-bounce-in">
          <span className="text-2xl">✨</span>
        </div>
        <div
          className="absolute -bottom-2 -left-6 w-12 h-12 bg-candy-mint rounded-full flex items-center justify-center shadow-kawaii-md animate-bounce-in"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-xl">🎨</span>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Social Proof Section
// ============================================
const SocialProofSection: React.FC = () => {
  const stats = [
    { value: "50,000+", label: "个家庭的选择", icon: Users },
    { value: "120,000+", label: "本绘本已生成", icon: BookOpen },
    { value: "99%", label: "用户好评率", icon: Star },
    { value: "3分钟", label: "平均创作时间", icon: Zap },
  ];

  return (
    <section className="py-16 bg-white/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <p className="text-center text-text-secondary mb-10">
          已有 <span className="text-candy-pink font-semibold">50,000+</span>{" "}
          个家庭创作了属于他们的故事
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-kawaii-xl bg-white shadow-kawaii-sm hover:shadow-kawaii-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-candy-pink/20 to-candy-lavender/20 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-candy-pink" />
              </div>
              <div className="font-display text-3xl font-bold text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Media Logos */}
        <div className="mt-12 pt-8 border-t border-text-primary/5">
          <p className="text-center text-sm text-text-tertiary mb-6">
            媒体报道
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
            {["36氪", "少年得到", "爱奇艺", "小红书", "抖音"].map((name) => (
              <div key={name} className="text-xl font-bold text-text-secondary">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// How it Works Section
// ============================================
const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "输入灵感",
      description: '告诉 AI 你想讲什么故事，比如"一只勇敢的小恐龙学会了交朋友"',
      color: "pink",
      demo: "🦕 + 💬 = 📖",
    },
    {
      number: "02",
      icon: Wand2,
      title: "生成文案",
      description: "AI 自动编写分镜故事，支持一键修改，让故事更符合你的想象",
      color: "lavender",
      demo: "✨ 魔法生成中...",
    },
    {
      number: "03",
      icon: Palette,
      title: "生成插画",
      description: "选择喜欢的画风，一键生成精美插画并自动排版成绘本",
      color: "mint",
      demo: "🎨 → 📚",
    },
  ];

  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-candy-pink/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Tag color="pink" className="mb-4">
            简单三步
          </Tag>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">
            创作一本绘本，只需三步
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            无需任何设计经验，AI 帮你完成从创意到成品的全过程
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              step={step}
              isActive={activeStep === index}
              onHover={() => setActiveStep(index)}
            />
          ))}
        </div>

        {/* Demo Video Link */}
        <div className="text-center mt-12">
          <Button variant="ghost" leftIcon={<Play className="w-4 h-4" />}>
            查看完整演示视频
          </Button>
        </div>
      </div>
    </section>
  );
};

interface StepCardProps {
  step: {
    number: string;
    icon: React.FC<{ className?: string }>;
    title: string;
    description: string;
    color: string;
    demo: string;
  };
  isActive: boolean;
  onHover: () => void;
}

const StepCard: React.FC<StepCardProps> = ({ step, isActive, onHover }) => {
  const colorStyles: Record<string, string> = {
    pink: "from-candy-pink to-candy-pink-light",
    lavender: "from-candy-lavender to-candy-pink",
    mint: "from-candy-mint to-candy-sky",
  };

  return (
    <div
      onMouseEnter={onHover}
      className={cn(
        "relative p-8 rounded-kawaii-2xl bg-white",
        "border-2 transition-all duration-300",
        isActive
          ? "border-candy-pink shadow-kawaii-lg scale-105"
          : "border-transparent shadow-kawaii-md hover:shadow-kawaii-lg"
      )}
    >
      {/* Step Number */}
      <div className="absolute -top-4 -left-2 font-display text-6xl font-bold text-candy-pink/10">
        {step.number}
      </div>

      {/* Icon */}
      <div
        className={cn(
          "w-16 h-16 rounded-kawaii-xl mb-6",
          "bg-gradient-to-br flex items-center justify-center",
          colorStyles[step.color]
        )}
      >
        <step.icon className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <h3 className="font-display text-xl font-semibold text-text-primary mb-3">
        {step.title}
      </h3>
      <p className="text-text-secondary mb-6">{step.description}</p>

      {/* Demo Preview */}
      <div
        className={cn(
          "p-4 rounded-kawaii-lg bg-gradient-to-br",
          "from-text-primary/5 to-text-primary/10",
          "text-center text-2xl",
          "transition-all duration-300",
          isActive && "animate-gentle-wobble"
        )}
      >
        {step.demo}
      </div>
    </div>
  );
};

// ============================================
// Feature Highlights Section
// ============================================
const FeatureHighlightsSection: React.FC = () => {
  const features = [
    {
      title: "多样化画风",
      subtitle: "满足不同年龄段审美",
      description:
        "从温柔水彩到皮克斯 3D，从日系治愈到中国风工笔，10+ 种专业画风任你选择，每种都经过精心调校。",
      image: "🎨",
      tags: ["水彩", "3D", "扁平", "手绘"],
      color: "pink",
      reverse: false,
    },
    {
      title: "寓教于乐模式",
      subtitle: "潜移默化培养好习惯",
      description:
        "内置教育主题库，涵盖情绪管理、社交技能、生活习惯等，让故事不只是故事，更是成长的礼物。",
      image: "📚",
      tags: ["情绪管理", "好习惯", "安全教育"],
      color: "mint",
      reverse: true,
    },
    {
      title: "角色一致性技术",
      subtitle: "独家技术，解决行业痛点",
      description:
        '采用先进的角色锁定技术，确保你的主角在每一页都保持一致的外貌特征，告别"变脸"困扰。',
      image: "🎯",
      tags: ["角色锁定", "风格统一", "专利技术"],
      color: "lavender",
      reverse: false,
    },
  ];

  return (
    <section id="features" className="py-24 bg-white/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <Tag color="lavender" className="mb-4">
            核心优势
          </Tag>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">
            为什么选择绘梦工坊？
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            我们专注于解决 AI 绘本创作的核心痛点，让每一本绘本都值得珍藏
          </p>
        </div>

        {/* Features */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <FeatureBlock key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface FeatureBlockProps {
  feature: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    tags: string[];
    color: string;
    reverse: boolean;
  };
}

const FeatureBlock: React.FC<FeatureBlockProps> = ({ feature }) => {
  const colorStyles: Record<
    string,
    { bg: string; tag: "pink" | "mint" | "lavender" }
  > = {
    pink: { bg: "from-candy-pink/20 to-candy-peach/20", tag: "pink" },
    mint: { bg: "from-candy-mint/20 to-candy-sky/20", tag: "mint" },
    lavender: {
      bg: "from-candy-lavender/20 to-candy-pink/20",
      tag: "lavender",
    },
  };

  return (
    <div
      className={cn(
        "grid md:grid-cols-2 gap-12 items-center",
        feature.reverse && "md:flex-row-reverse"
      )}
    >
      {/* Image */}
      <div className={cn(feature.reverse && "md:order-2")}>
        <div
          className={cn(
            "aspect-square max-w-md mx-auto rounded-kawaii-2xl",
            "bg-gradient-to-br p-12",
            "flex items-center justify-center",
            "shadow-kawaii-lg",
            colorStyles[feature.color].bg
          )}
        >
          <span className="text-[120px] animate-gentle-wobble">
            {feature.image}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={cn(feature.reverse && "md:order-1")}>
        <p className="text-candy-pink font-medium mb-2">{feature.subtitle}</p>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
          {feature.title}
        </h3>
        <p className="text-text-secondary text-lg mb-6 leading-relaxed">
          {feature.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          {feature.tags.map((tag) => (
            <Tag key={tag} color={colorStyles[feature.color].tag}>
              {tag}
            </Tag>
          ))}
        </div>
        <Button
          variant="secondary"
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          了解更多
        </Button>
      </div>
    </div>
  );
};

// ============================================
// Gallery Preview Section
// ============================================
const GalleryPreviewSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const books = [
    {
      title: "勇敢的小恐龙",
      author: "乐乐妈妈",
      cover: "🦕",
      style: "水彩风",
      color: "from-candy-mint/30 to-candy-sky/30",
    },
    {
      title: "星星的秘密",
      author: "星星爸爸",
      cover: "⭐",
      style: "梦幻风",
      color: "from-candy-lavender/30 to-candy-pink/30",
    },
    {
      title: "小兔子找朋友",
      author: "兔兔家族",
      cover: "🐰",
      style: "日系治愈",
      color: "from-candy-pink/30 to-candy-peach/30",
    },
    {
      title: "海底冒险记",
      author: "海洋探险家",
      cover: "🐠",
      style: "3D卡通",
      color: "from-candy-sky/30 to-candy-mint/30",
    },
    {
      title: "森林音乐会",
      author: "音乐小精灵",
      cover: "🎵",
      style: "扁平插画",
      color: "from-candy-lemon/30 to-candy-mint/30",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % books.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + books.length) % books.length);
  };

  return (
    <section id="gallery" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Tag color="peach" className="mb-4">
            精选作品
          </Tag>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">
            看看家长们都创作了什么
          </h2>
          <p className="text-text-secondary text-lg">
            所有的爱与想象力，都值得被记录 💝
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-kawaii-md flex items-center justify-center text-text-secondary hover:text-candy-pink hover:shadow-kawaii-lg transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-kawaii-md flex items-center justify-center text-text-secondary hover:text-candy-pink hover:shadow-kawaii-lg transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden mx-12">
            <div
              className="flex transition-transform duration-500 ease-kawaii-out-soft"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {books.map((book, index) => (
                <div key={index} className="w-1/3 flex-shrink-0 px-4">
                  <GalleryCard book={book} />
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {books.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "w-8 bg-candy-pink"
                    : "bg-text-primary/20 hover:bg-text-primary/40"
                )}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
            去广场看更多
          </Button>
        </div>
      </div>
    </section>
  );
};

interface GalleryCardProps {
  book: {
    title: string;
    author: string;
    cover: string;
    style: string;
    color: string;
  };
}

const GalleryCard: React.FC<GalleryCardProps> = ({ book }) => {
  return (
    <div className="group cursor-pointer">
      <div className="bg-white rounded-kawaii-2xl shadow-kawaii-md overflow-hidden transition-all duration-300 group-hover:shadow-kawaii-xl group-hover:-translate-y-2">
        {/* Cover */}
        <div
          className={cn(
            "aspect-[3/4] bg-gradient-to-br flex items-center justify-center",
            book.color
          )}
        >
          <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
            {book.cover}
          </span>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="font-display font-semibold text-text-primary mb-1 truncate">
            {book.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">{book.author}</span>
            <Tag color="pink" className="text-[10px]">
              {book.style}
            </Tag>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Testimonials Section
// ============================================
const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      content:
        '女儿每天睡前都要听我用绘梦工坊做的故事，她说这是"妈妈牌"绘本，比买的还好看！',
      author: "乐乐妈妈",
      role: "5岁女孩的妈妈",
      avatar: "👩",
    },
    {
      content:
        "作为一个完全不会画画的爸爸，居然能给儿子做出这么精美的绘本，太有成就感了！",
      author: "小明爸爸",
      role: "4岁男孩的爸爸",
      avatar: "👨",
    },
    {
      content:
        "角色一致性功能太棒了！之前用其他工具，主角每页都长得不一样，孩子都认不出来。",
      author: "糖糖奶奶",
      role: "3岁孙女的奶奶",
      avatar: "👵",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-candy-pink/5 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Tag color="lemon" className="mb-4">
            用户心声
          </Tag>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">
            听听家长们怎么说
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-kawaii-2xl p-8 shadow-kawaii-md hover:shadow-kawaii-lg transition-shadow duration-300"
            >
              <Quote className="w-10 h-10 text-candy-pink/20 mb-4" />
              <p className="text-text-primary mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-dream flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// CTA Section
// ============================================
const CTASection: React.FC = () => {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative bg-gradient-dream rounded-kawaii-2xl p-12 md:p-16 text-center overflow-hidden">
          {/* Decorations */}
          <div className="absolute top-4 left-4 text-4xl animate-gentle-wobble">
            ✨
          </div>
          <div
            className="absolute top-8 right-8 text-3xl animate-gentle-wobble"
            style={{ animationDelay: "0.5s" }}
          >
            🌟
          </div>
          <div
            className="absolute bottom-4 left-8 text-3xl animate-gentle-wobble"
            style={{ animationDelay: "1s" }}
          >
            💫
          </div>
          <div
            className="absolute bottom-8 right-4 text-4xl animate-gentle-wobble"
            style={{ animationDelay: "0.3s" }}
          >
            🎨
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            开始创作属于你们的故事
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            每个孩子都值得拥有一本独一无二的绘本，记录成长中的奇思妙想
          </p>
          <Button
            size="lg"
            className="bg-white text-candy-pink hover:bg-white/90 shadow-kawaii-xl"
            rightIcon={<Sparkles className="w-5 h-5" />}
          >
            立即免费创作
          </Button>
          <p className="text-white/60 text-sm mt-4">
            无需信用卡 · 永久免费版可用
          </p>
        </div>
      </div>
    </section>
  );
};

// ============================================
// Footer
// ============================================
const Footer: React.FC = () => {
  const links = {
    product: [
      { label: "功能介绍", href: "#" },
      { label: "价格方案", href: "#" },
      { label: "更新日志", href: "#" },
      { label: "API 文档", href: "#" },
    ],
    support: [
      { label: "帮助中心", href: "#" },
      { label: "联系我们", href: "#" },
      { label: "常见问题", href: "#" },
      { label: "社区论坛", href: "#" },
    ],
    legal: [
      { label: "用户协议", href: "#" },
      { label: "隐私政策", href: "#" },
      { label: "儿童隐私保护", href: "#" },
      { label: "版权声明", href: "#" },
    ],
    company: [
      { label: "关于我们", href: "#" },
      { label: "加入我们", href: "#" },
      { label: "媒体资源", href: "#" },
      { label: "合作伙伴", href: "#" },
    ],
  };

  return (
    <footer className="bg-white border-t border-text-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-text-primary">
                绘梦工坊
              </span>
            </Link>
            <p className="text-text-secondary text-sm mb-6 max-w-xs">
              专为亲子设计的 AI 绘本共创平台，让每个孩子都拥有独一无二的故事。
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube, Mail].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-text-primary/5 flex items-center justify-center text-text-secondary hover:bg-candy-pink/10 hover:text-candy-pink transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">产品</h4>
            <ul className="space-y-3">
              {links.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-candy-pink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-4">支持</h4>
            <ul className="space-y-3">
              {links.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-candy-pink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-4">法律</h4>
            <ul className="space-y-3">
              {links.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-candy-pink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-4">公司</h4>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-candy-pink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-text-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-tertiary">
            © 2024 绘梦工坊. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-text-tertiary">
            <Shield className="w-4 h-4" />
            <span>已通过儿童隐私保护认证</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LandingPage;
