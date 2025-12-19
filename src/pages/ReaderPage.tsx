// src/pages/ReaderPage.tsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Share2,
  Heart,
  Download,
  Edit3,
  Home,
  Play,
  Pause,
  RotateCcw,
  Settings,
} from "lucide-react";

const ReaderPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // 模拟绘本数据
  const book = {
    id: bookId,
    title: "小熊的冬日冒险",
    author: "乐乐妈妈",
    pages: [
      {
        emoji: "🐻",
        text: "在一片宁静的森林深处，住着一只名叫毛毛的小熊。每年冬天，所有的熊都会冬眠，但毛毛却有一个小秘密...",
      },
      {
        emoji: "❄️",
        text: '"我不想睡觉！"毛毛对妈妈说，"冬天一定有很多好玩的事情，我想去看看！"',
      },
      {
        emoji: "🧣",
        text: '熊妈妈温柔地笑了笑："好吧，勇敢的小熊，去探索吧，但要记得穿暖和哦。"',
      },
      {
        emoji: "⛄",
        text: "毛毛裹上厚厚的围巾，踏出了温暖的树洞。哇！外面的世界变成了白色的童话王国！",
      },
      {
        emoji: "🐰",
        text: '他遇到了正在堆雪人的小兔子。"你好！我是毛毛，我可以和你一起玩吗？"',
      },
      {
        emoji: "⛷️",
        text: '小兔子惊讶地说："一只不冬眠的熊？太酷了！来，我们一起滑雪吧！"',
      },
      {
        emoji: "🎿",
        text: "毛毛度过了最快乐的冬天，他学会了滑雪、打雪仗，还交到了很多新朋友。",
      },
      {
        emoji: "🌸",
        text: '春天来了，毛毛回到树洞，给刚醒来的妈妈讲述他的冬日冒险。"明年，我还要做一只不冬眠的熊！"',
      },
    ],
  };

  const totalPages = book.pages.length;

  const goToPage = (page: number) => {
    if (page >= 0 && page < totalPages) {
      setCurrentPage(page);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      className={cn(
        "min-h-screen bg-gradient-to-b from-cream to-cream-dark",
        "flex flex-col"
      )}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-text-primary/5">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-text-primary/10 transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
            <div>
              <h1 className="font-semibold text-text-primary">{book.title}</h1>
              <p className="text-xs text-text-tertiary">作者：{book.author}</p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "p-2 rounded-full transition-colors",
                isLiked
                  ? "text-candy-pink"
                  : "text-text-secondary hover:bg-text-primary/10"
              )}
            >
              <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
            </button>
            <button className="p-2 rounded-full text-text-secondary hover:bg-text-primary/10 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full text-text-secondary hover:bg-text-primary/10 transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => navigate(`/edit/${bookId}`)}
              leftIcon={<Edit3 className="w-4 h-4" />}
            >
              编辑
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl">
          {/* Book */}
          <div className="relative">
            {/* Page */}
            <div className="aspect-[4/3] md:aspect-[16/10] rounded-kawaii-2xl overflow-hidden shadow-kawaii-xl bg-white">
              <div
                className={cn(
                  "h-full bg-gradient-to-br from-candy-pink/10 to-candy-lavender/10",
                  "flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 p-6 md:p-12",
                  "transition-all duration-500"
                )}
              >
                {/* Illustration */}
                <div className="flex-shrink-0">
                  <span className="text-[100px] md:text-[150px] block animate-gentle-wobble">
                    {book.pages[currentPage].emoji}
                  </span>
                </div>

                {/* Text */}
                <div className="flex-1 max-w-md text-center md:text-left">
                  <p className="text-lg md:text-xl text-text-primary leading-relaxed">
                    {book.pages[currentPage].text}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              className={cn(
                "absolute left-2 md:-left-16 top-1/2 -translate-y-1/2",
                "w-12 h-12 rounded-full bg-white shadow-kawaii-md",
                "flex items-center justify-center",
                "text-text-secondary hover:text-candy-pink",
                "disabled:opacity-30 disabled:cursor-not-allowed",
                "transition-all duration-200"
              )}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className={cn(
                "absolute right-2 md:-right-16 top-1/2 -translate-y-1/2",
                "w-12 h-12 rounded-full bg-white shadow-kawaii-md",
                "flex items-center justify-center",
                "text-text-secondary hover:text-candy-pink",
                "disabled:opacity-30 disabled:cursor-not-allowed",
                "transition-all duration-200"
              )}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Page Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {book.pages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  index === currentPage
                    ? "w-8 bg-candy-pink"
                    : "bg-text-primary/20 hover:bg-text-primary/40"
                )}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-3 rounded-full bg-white shadow-kawaii-sm hover:shadow-kawaii-md transition-all"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-text-secondary" />
              ) : (
                <Volume2 className="w-5 h-5 text-text-secondary" />
              )}
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-4 rounded-full bg-gradient-dream shadow-kawaii-pink hover:scale-105 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-0.5" />
              )}
            </button>
            <button
              onClick={() => goToPage(0)}
              className="p-3 rounded-full bg-white shadow-kawaii-sm hover:shadow-kawaii-md transition-all"
            >
              <RotateCcw className="w-5 h-5 text-text-secondary" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-3 rounded-full bg-white shadow-kawaii-sm hover:shadow-kawaii-md transition-all"
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5 text-text-secondary" />
              ) : (
                <Maximize className="w-5 h-5 text-text-secondary" />
              )}
            </button>
          </div>

          {/* Page Number */}
          <p className="text-center text-sm text-text-tertiary mt-4">
            {currentPage + 1} / {totalPages}
          </p>
        </div>
      </main>

      {/* Bottom Actions */}
      <div className="sticky bottom-0 bg-white/80 backdrop-blur-lg border-t border-text-primary/5 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/app")}
            leftIcon={<Home className="w-4 h-4" />}
          >
            返回首页
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => navigate("/create")}>
              创作类似绘本
            </Button>
            <Button
              onClick={() => {}}
              leftIcon={<Share2 className="w-4 h-4" />}
            >
              分享给家人
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReaderPage;
