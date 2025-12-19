// src/pages/GalleryPage.tsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/utils/cn";
import { Button, Card, Tag, Input, Avatar } from "@/components/ui";
import {
  Search,
  Filter,
  Heart,
  Eye,
  MessageCircle,
  Share2,
  Sparkles,
  TrendingUp,
  Clock,
  BookOpen,
  Star,
  Flame,
  Moon,
  Microscope,
  Target,
  Baby,
  Palette,
  Music,
  Plane,
  TreePine,
  X,
  ChevronDown,
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  Bookmark,
  MoreHorizontal,
  Play,
  Copy,
  ExternalLink,
  Loader2,
  ArrowUp,
} from "lucide-react";

// ============================================
// Types
// ============================================
interface Book {
  id: string;
  title: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  cover: string;
  coverEmoji: string;
  coverGradient: string;
  likes: number;
  views: number;
  comments: number;
  tags: string[];
  style: string;
  ageGroup: string;
  createdAt: string;
  isLiked: boolean;
  isBookmarked: boolean;
  pageCount: number;
}

interface FilterState {
  category: string;
  ageGroup: string;
  style: string;
  sortBy: string;
}

// ============================================
// Mock Data
// ============================================
const generateMockBooks = (count: number, startIndex: number = 0): Book[] => {
  const titles = [
    "小兔子的牙齿去哪了",
    "太空漫游记",
    "勇敢的小恐龙",
    "森林音乐会",
    "彩虹桥的秘密",
    "不想睡觉的星星",
    "小熊学分享",
    "海底探险家",
    "云朵棉花糖",
    "会飞的小象",
    "神奇的种子",
    "月亮船",
    "小刺猬的拥抱",
    "勇敢看牙医",
    "蔬菜王国历险记",
    "我的影子朋友",
    "下雨天的冒险",
    "小企鹅找妈妈",
    "魔法图书馆",
    "星星的愿望",
  ];

  const authors = [
    { id: "1", name: "乐乐妈妈", avatar: "" },
    { id: "2", name: "星星爸爸", avatar: "" },
    { id: "3", name: "童话王国", avatar: "" },
    { id: "4", name: "梦想绘本师", avatar: "" },
    { id: "5", name: "阳光妈妈", avatar: "" },
    { id: "6", name: "快乐童年", avatar: "" },
    { id: "7", name: "小熊工作室", avatar: "" },
    { id: "8", name: "彩虹姐姐", avatar: "" },
  ];

  const emojis = [
    "🐰",
    "🚀",
    "🦕",
    "🎵",
    "🌈",
    "⭐",
    "🐻",
    "🐠",
    "☁️",
    "🐘",
    "🌱",
    "🌙",
    "🦔",
    "🦷",
    "🥕",
    "👤",
    "🌧️",
    "🐧",
    "📚",
    "✨",
  ];

  const gradients = [
    "from-candy-pink/30 to-candy-peach/30",
    "from-candy-sky/30 to-candy-lavender/30",
    "from-candy-mint/30 to-candy-sky/30",
    "from-candy-lemon/30 to-candy-mint/30",
    "from-candy-lavender/30 to-candy-pink/30",
    "from-candy-peach/30 to-candy-lemon/30",
  ];

  const tagOptions = [
    "睡前故事",
    "科普",
    "习惯养成",
    "情绪管理",
    "冒险",
    "友谊",
    "亲情",
    "自然",
  ];
  const styles = ["水彩风", "卡通风", "3D风格", "日系治愈", "扁平插画"];
  const ageGroups = ["0-3岁", "3-6岁", "6-9岁"];

  return Array.from({ length: count }, (_, i) => {
    const index = (startIndex + i) % titles.length;
    return {
      id: `book-${startIndex + i}`,
      title: titles[index],
      author: authors[Math.floor(Math.random() * authors.length)],
      cover: "",
      coverEmoji: emojis[index],
      coverGradient: gradients[Math.floor(Math.random() * gradients.length)],
      likes: Math.floor(Math.random() * 500) + 50,
      views: Math.floor(Math.random() * 2000) + 200,
      comments: Math.floor(Math.random() * 50) + 5,
      tags: [
        tagOptions[Math.floor(Math.random() * tagOptions.length)],
        tagOptions[Math.floor(Math.random() * tagOptions.length)],
      ].filter((v, i, a) => a.indexOf(v) === i),
      style: styles[Math.floor(Math.random() * styles.length)],
      ageGroup: ageGroups[Math.floor(Math.random() * ageGroups.length)],
      createdAt: `${Math.floor(Math.random() * 7) + 1}天前`,
      isLiked: Math.random() > 0.7,
      isBookmarked: Math.random() > 0.8,
      pageCount: Math.floor(Math.random() * 8) + 6,
    };
  });
};

// ============================================
// Main Component
// ============================================
const GalleryPage: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"waterfall" | "grid">("waterfall");
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    ageGroup: "all",
    style: "all",
    sortBy: "hot",
  });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [previewBook, setPreviewBook] = useState<Book | null>(null);

  const loadMoreRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Initial load
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setBooks(generateMockBooks(12));
      setIsLoading(false);
    }, 1000);
  }, [filters]);

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, books.length]);

  // Scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadMore = () => {
    if (books.length >= 48) {
      setHasMore(false);
      return;
    }
    setIsLoadingMore(true);
    setTimeout(() => {
      setBooks((prev) => [...prev, ...generateMockBooks(8, prev.length)]);
      setIsLoadingMore(false);
    }, 800);
  };

  const handleLike = (bookId: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId
          ? {
              ...book,
              isLiked: !book.isLiked,
              likes: book.isLiked ? book.likes - 1 : book.likes + 1,
            }
          : book
      )
    );
  };

  const handleBookmark = (bookId: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId
          ? { ...book, isBookmarked: !book.isBookmarked }
          : book
      )
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark">
      {/* Header */}
      <GalleryHeader />

      {/* Search & Filter Bar */}
      <SearchFilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filters={filters}
        setFilters={setFilters}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {/* Active Filters */}
        {(filters.category !== "all" ||
          filters.ageGroup !== "all" ||
          filters.style !== "all") && (
          <ActiveFilters filters={filters} setFilters={setFilters} />
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-text-secondary">
            共找到{" "}
            <span className="font-semibold text-text-primary">1,234</span>{" "}
            本绘本
          </p>
        </div>

        {/* Book Grid */}
        {isLoading ? (
          <LoadingSkeleton viewMode={viewMode} />
        ) : (
          <>
            <div
              className={cn(
                viewMode === "waterfall"
                  ? "columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
                  : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              )}
            >
              {books.map((book, index) => (
                <BookCard
                  key={book.id}
                  book={book}
                  index={index}
                  viewMode={viewMode}
                  onLike={handleLike}
                  onBookmark={handleBookmark}
                  onPreview={setPreviewBook}
                />
              ))}
            </div>

            {/* Load More */}
            <div ref={loadMoreRef} className="py-8 flex justify-center">
              {isLoadingMore && (
                <div className="flex items-center gap-2 text-text-secondary">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>加载更多...</span>
                </div>
              )}
              {!hasMore && (
                <p className="text-text-tertiary text-sm">已经到底啦 ✨</p>
              )}
            </div>
          </>
        )}
      </main>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className={cn(
            "fixed bottom-6 right-6 z-40",
            "w-12 h-12 rounded-full",
            "bg-white shadow-kawaii-lg",
            "flex items-center justify-center",
            "text-candy-pink hover:bg-candy-pink hover:text-white",
            "transition-all duration-300",
            "animate-bounce-in"
          )}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Book Preview Modal */}
      {previewBook && (
        <BookPreviewModal
          book={previewBook}
          onClose={() => setPreviewBook(null)}
          onLike={handleLike}
          onBookmark={handleBookmark}
        />
      )}
    </div>
  );
};

// ============================================
// Gallery Header
// ============================================
const GalleryHeader: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-text-primary/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="font-display font-bold text-lg text-text-primary">
                绘本广场
              </h1>
              <p className="text-xs text-text-tertiary">发现精彩故事</p>
            </div>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/app/library")}
            >
              我的绘本
            </Button>
            <Button
              size="sm"
              onClick={() => navigate("/create")}
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              开始创作
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

// ============================================
// Search & Filter Bar
// ============================================
interface SearchFilterBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  viewMode: "waterfall" | "grid";
  setViewMode: (mode: "waterfall" | "grid") => void;
}

const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  showFilters,
  setShowFilters,
  viewMode,
  setViewMode,
}) => {
  const categories = [
    { id: "all", label: "全部", icon: Grid3X3 },
    { id: "hot", label: "最热", icon: Flame },
    { id: "new", label: "最新", icon: Clock },
    { id: "bedtime", label: "睡前故事", icon: Moon },
    { id: "science", label: "科普", icon: Microscope },
    { id: "habit", label: "习惯养成", icon: Target },
    { id: "emotion", label: "情绪管理", icon: Heart },
    { id: "adventure", label: "冒险", icon: Plane },
    { id: "nature", label: "自然", icon: TreePine },
    { id: "music", label: "音乐艺术", icon: Music },
  ];

  const ageGroups = [
    { id: "all", label: "全部年龄" },
    { id: "0-3", label: "0-3岁" },
    { id: "3-6", label: "3-6岁" },
    { id: "6-9", label: "6-9岁" },
    { id: "9-12", label: "9-12岁" },
  ];

  const styles = [
    { id: "all", label: "全部风格" },
    { id: "watercolor", label: "水彩风" },
    { id: "cartoon", label: "卡通风" },
    { id: "3d", label: "3D风格" },
    { id: "japanese", label: "日系治愈" },
    { id: "flat", label: "扁平插画" },
  ];

  const sortOptions = [
    { id: "hot", label: "最热门" },
    { id: "new", label: "最新发布" },
    { id: "likes", label: "点赞最多" },
    { id: "views", label: "浏览最多" },
  ];

  return (
    <div className="sticky top-[73px] z-40 bg-cream/95 backdrop-blur-md border-b border-text-primary/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Search Row */}
        <div className="py-4 flex items-center gap-4">
          {/* Search Input */}
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索绘本、作者、标签..."
              className={cn(
                "w-full pl-12 pr-4 py-3",
                "bg-white border-2 border-text-primary/10",
                "rounded-full",
                "text-text-primary placeholder:text-text-tertiary",
                "transition-all duration-200",
                "hover:border-candy-pink-light",
                "focus:outline-none focus:border-candy-pink",
                "focus:shadow-[0_0_0_4px_rgba(255,143,171,0.15)]"
              )}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-text-primary/10"
              >
                <X className="w-4 h-4 text-text-tertiary" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <Button
            variant={showFilters ? "secondary" : "ghost"}
            onClick={() => setShowFilters(!showFilters)}
            leftIcon={<SlidersHorizontal className="w-4 h-4" />}
          >
            筛选
          </Button>

          {/* View Mode Toggle */}
          <div className="hidden md:flex items-center border border-text-primary/10 rounded-kawaii-md overflow-hidden">
            <button
              onClick={() => setViewMode("waterfall")}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === "waterfall"
                  ? "bg-candy-pink/10 text-candy-pink"
                  : "text-text-secondary hover:bg-text-primary/5"
              )}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === "grid"
                  ? "bg-candy-pink/10 text-candy-pink"
                  : "text-text-secondary hover:bg-text-primary/5"
              )}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tags */}
        <div className="pb-4 -mx-4 px-4 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map((cat) => {
              const isActive = filters.category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilters({ ...filters, category: cat.id })}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full",
                    "text-sm font-medium whitespace-nowrap",
                    "transition-all duration-200",
                    isActive
                      ? "bg-candy-pink text-white shadow-kawaii-pink"
                      : "bg-white text-text-secondary hover:bg-candy-pink/10 hover:text-candy-pink"
                  )}
                >
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="pb-4 pt-2 border-t border-text-primary/5 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Age Group */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  适合年龄
                </label>
                <div className="flex flex-wrap gap-2">
                  {ageGroups.map((age) => (
                    <button
                      key={age.id}
                      onClick={() =>
                        setFilters({ ...filters, ageGroup: age.id })
                      }
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm",
                        "transition-all duration-200",
                        filters.ageGroup === age.id
                          ? "bg-candy-mint text-white"
                          : "bg-white text-text-secondary hover:bg-candy-mint/10"
                      )}
                    >
                      {age.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  画风
                </label>
                <div className="flex flex-wrap gap-2">
                  {styles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() =>
                        setFilters({ ...filters, style: style.id })
                      }
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm",
                        "transition-all duration-200",
                        filters.style === style.id
                          ? "bg-candy-lavender text-white"
                          : "bg-white text-text-secondary hover:bg-candy-lavender/10"
                      )}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  排序方式
                </label>
                <div className="flex flex-wrap gap-2">
                  {sortOptions.map((sort) => (
                    <button
                      key={sort.id}
                      onClick={() =>
                        setFilters({ ...filters, sortBy: sort.id })
                      }
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm",
                        "transition-all duration-200",
                        filters.sortBy === sort.id
                          ? "bg-candy-sky text-white"
                          : "bg-white text-text-secondary hover:bg-candy-sky/10"
                      )}
                    >
                      {sort.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// Active Filters
// ============================================
interface ActiveFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  setFilters,
}) => {
  const filterLabels: Record<string, Record<string, string>> = {
    category: {
      hot: "最热",
      new: "最新",
      bedtime: "睡前故事",
      science: "科普",
      habit: "习惯养成",
    },
    ageGroup: {
      "0-3": "0-3岁",
      "3-6": "3-6岁",
      "6-9": "6-9岁",
      "9-12": "9-12岁",
    },
    style: {
      watercolor: "水彩风",
      cartoon: "卡通风",
      "3d": "3D风格",
      japanese: "日系治愈",
      flat: "扁平插画",
    },
  };

  const activeFilters = [
    filters.category !== "all" && {
      key: "category",
      value: filters.category,
      label: filterLabels.category[filters.category],
    },
    filters.ageGroup !== "all" && {
      key: "ageGroup",
      value: filters.ageGroup,
      label: filterLabels.ageGroup[filters.ageGroup],
    },
    filters.style !== "all" && {
      key: "style",
      value: filters.style,
      label: filterLabels.style[filters.style],
    },
  ].filter(Boolean) as { key: string; value: string; label: string }[];

  const clearFilter = (key: string) => {
    setFilters({ ...filters, [key]: "all" });
  };

  const clearAll = () => {
    setFilters({
      category: "all",
      ageGroup: "all",
      style: "all",
      sortBy: filters.sortBy,
    });
  };

  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      <span className="text-sm text-text-secondary">已选：</span>
      {activeFilters.map((filter) => (
        <span
          key={filter.key}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-candy-pink/10 text-candy-pink text-sm"
        >
          {filter.label}
          <button
            onClick={() => clearFilter(filter.key)}
            className="p-0.5 rounded-full hover:bg-candy-pink/20"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <button
        onClick={clearAll}
        className="text-sm text-text-tertiary hover:text-candy-pink transition-colors"
      >
        清除全部
      </button>
    </div>
  );
};

// ============================================
// Book Card
// ============================================
interface BookCardProps {
  book: Book;
  index: number;
  viewMode: "waterfall" | "grid";
  onLike: (id: string) => void;
  onBookmark: (id: string) => void;
  onPreview: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({
  book,
  index,
  viewMode,
  onLike,
  onBookmark,
  onPreview,
}) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  // 瀑布流随机高度
  const aspectRatios = [
    "aspect-[3/4]",
    "aspect-[4/5]",
    "aspect-[3/4.5]",
    "aspect-[4/4.5]",
  ];
  const aspectRatio =
    viewMode === "waterfall"
      ? aspectRatios[index % aspectRatios.length]
      : "aspect-[3/4]";

  return (
    <div
      className={cn(
        "group relative",
        viewMode === "waterfall" ? "break-inside-avoid mb-4" : ""
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "bg-white rounded-kawaii-xl overflow-hidden",
          "border border-text-primary/5",
          "shadow-kawaii-sm hover:shadow-kawaii-lg",
          "transition-all duration-300",
          "hover:-translate-y-1",
          "cursor-pointer"
        )}
        onClick={() => onPreview(book)}
      >
        {/* Cover */}
        <div className={cn("relative overflow-hidden", aspectRatio)}>
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br",
              book.coverGradient,
              "flex items-center justify-center",
              "transition-transform duration-500",
              isHovered && "scale-105"
            )}
          >
            <span
              className={cn(
                "text-6xl md:text-7xl",
                "transition-transform duration-300",
                isHovered && "scale-110 rotate-3"
              )}
            >
              {book.coverEmoji}
            </span>
          </div>

          {/* Overlay Actions */}
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent",
              "opacity-0 group-hover:opacity-100",
              "transition-opacity duration-300",
              "flex flex-col justify-end p-4"
            )}
          >
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="flex-1 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onPreview(book);
                }}
                leftIcon={<Play className="w-3 h-3" />}
              >
                阅读
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 text-xs bg-white/20 text-white border-white/30 hover:bg-white/30"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/create");
                }}
                leftIcon={<Copy className="w-3 h-3" />}
              >
                同款制作
              </Button>
            </div>
          </div>

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            <Tag
              color="pink"
              className="text-[10px] bg-white/90 backdrop-blur-sm"
            >
              {book.style}
            </Tag>
            <div className="flex gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onBookmark(book.id);
                }}
                className={cn(
                  "p-1.5 rounded-full backdrop-blur-sm transition-all duration-200",
                  book.isBookmarked
                    ? "bg-candy-lemon text-white"
                    : "bg-white/80 text-text-secondary hover:bg-white"
                )}
              >
                <Bookmark
                  className={cn("w-4 h-4", book.isBookmarked && "fill-current")}
                />
              </button>
            </div>
          </div>

          {/* Page Count */}
          <div className="absolute bottom-3 right-3">
            <span className="px-2 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs text-text-secondary">
              {book.pageCount}页
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-1 group-hover:text-candy-pink transition-colors">
            {book.title}
          </h3>

          {/* Author */}
          <div className="flex items-center gap-2 mb-3">
            <Avatar size="sm" fallback={book.author.name.charAt(0)} />
            <span className="text-sm text-text-secondary truncate">
              {book.author.name}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {book.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full bg-text-primary/5 text-[10px] text-text-tertiary"
              >
                {tag}
              </span>
            ))}
            <span className="px-2 py-0.5 rounded-full bg-text-primary/5 text-[10px] text-text-tertiary">
              {book.ageGroup}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-text-tertiary">
            <div className="flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onLike(book.id);
                }}
                className={cn(
                  "flex items-center gap-1 transition-colors",
                  book.isLiked ? "text-candy-pink" : "hover:text-candy-pink"
                )}
              >
                <Heart
                  className={cn("w-4 h-4", book.isLiked && "fill-current")}
                />
                {book.likes}
              </button>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {book.views}
              </span>
            </div>
            <span>{book.createdAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Book Preview Modal
// ============================================
interface BookPreviewModalProps {
  book: Book;
  onClose: () => void;
  onLike: (id: string) => void;
  onBookmark: (id: string) => void;
}

const BookPreviewModal: React.FC<BookPreviewModalProps> = ({
  book,
  onClose,
  onLike,
  onBookmark,
}) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);

  // Mock pages
  const mockPages = [
    { text: "从前，有一只可爱的小兔子，它有一颗特别的牙齿...", emoji: "🐰" },
    { text: "有一天，小兔子发现自己的牙齿不见了！", emoji: "😮" },
    { text: '"我的牙齿去哪了？"小兔子着急地问妈妈。', emoji: "🐰" },
    { text: '妈妈笑着说："别担心，牙仙子会来的。"', emoji: "🧚" },
    { text: "那天晚上，小兔子把牙齿放在枕头下...", emoji: "🌙" },
    { text: "第二天早上，牙齿变成了一枚闪亮的金币！", emoji: "✨" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-kawaii-2xl shadow-kawaii-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-2">
          {/* Left: Book Preview */}
          <div className="p-6 bg-gradient-to-br from-candy-pink/10 to-candy-lavender/10">
            {/* Book */}
            <div className="aspect-[3/4] rounded-kawaii-xl overflow-hidden bg-white shadow-kawaii-lg relative">
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br flex items-center justify-center",
                  book.coverGradient
                )}
              >
                <div className="text-center p-6">
                  <span className="text-7xl mb-4 block">
                    {mockPages[currentPage]?.emoji || book.coverEmoji}
                  </span>
                  <p className="text-text-primary text-sm leading-relaxed">
                    {mockPages[currentPage]?.text}
                  </p>
                </div>
              </div>

              {/* Page Number */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/80 text-xs text-text-secondary">
                {currentPage + 1} / {mockPages.length}
              </div>
            </div>

            {/* Page Navigation */}
            <div className="flex justify-center gap-1.5 mt-4">
              {mockPages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-200",
                    index === currentPage
                      ? "w-6 bg-candy-pink"
                      : "bg-text-primary/20 hover:bg-text-primary/40"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="p-6 flex flex-col">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-text-primary/10 transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>

            {/* Title */}
            <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
              {book.title}
            </h2>

            {/* Author */}
            <div className="flex items-center gap-3 mb-4">
              <Avatar size="md" fallback={book.author.name.charAt(0)} />
              <div>
                <p className="font-medium text-text-primary">
                  {book.author.name}
                </p>
                <p className="text-sm text-text-tertiary">
                  {book.createdAt}发布
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Tag color="pink">{book.style}</Tag>
              <Tag color="mint">{book.ageGroup}</Tag>
              {book.tags.map((tag) => (
                <Tag key={tag} color="lavender">
                  {tag}
                </Tag>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-6 text-sm text-text-secondary">
              <span className="flex items-center gap-1">
                <Heart
                  className={cn(
                    "w-4 h-4",
                    book.isLiked && "fill-candy-pink text-candy-pink"
                  )}
                />
                {book.likes} 喜欢
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {book.views} 浏览
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                {book.comments} 评论
              </span>
            </div>

            {/* Description */}
            <div className="flex-1 mb-6">
              <p className="text-text-secondary text-sm leading-relaxed">
                这是一个关于小兔子换牙的温馨故事，帮助孩子了解换牙是成长的自然过程，
                不必害怕，还能期待牙仙子的礼物呢！
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <Button
                  className="flex-1"
                  leftIcon={<BookOpen className="w-4 h-4" />}
                >
                  开始阅读
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => navigate("/create")}
                  leftIcon={<Sparkles className="w-4 h-4" />}
                >
                  同款制作
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => onLike(book.id)}
                  leftIcon={
                    <Heart
                      className={cn(
                        "w-4 h-4",
                        book.isLiked && "fill-candy-pink text-candy-pink"
                      )}
                    />
                  }
                >
                  {book.isLiked ? "已喜欢" : "喜欢"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => onBookmark(book.id)}
                  leftIcon={
                    <Bookmark
                      className={cn(
                        "w-4 h-4",
                        book.isBookmarked && "fill-candy-lemon text-candy-lemon"
                      )}
                    />
                  }
                >
                  {book.isBookmarked ? "已收藏" : "收藏"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  leftIcon={<Share2 className="w-4 h-4" />}
                >
                  分享
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Loading Skeleton
// ============================================
const LoadingSkeleton: React.FC<{ viewMode: "waterfall" | "grid" }> = ({
  viewMode,
}) => {
  const skeletonCount = 8;

  return (
    <div
      className={cn(
        viewMode === "waterfall"
          ? "columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
          : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
      )}
    >
      {Array.from({ length: skeletonCount }).map((_, i) => {
        const heights = ["h-64", "h-72", "h-80", "h-68"];
        return (
          <div
            key={i}
            className={cn(
              "bg-white rounded-kawaii-xl overflow-hidden",
              viewMode === "waterfall" ? "break-inside-avoid mb-4" : ""
            )}
          >
            <div
              className={cn(
                "bg-gradient-to-br from-text-primary/5 to-text-primary/10 animate-pulse",
                viewMode === "waterfall"
                  ? heights[i % heights.length]
                  : "aspect-[3/4]"
              )}
            />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-text-primary/10 rounded-full w-3/4 animate-pulse" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-text-primary/10 animate-pulse" />
                <div className="h-3 bg-text-primary/10 rounded-full w-20 animate-pulse" />
              </div>
              <div className="flex gap-2">
                <div className="h-5 bg-text-primary/10 rounded-full w-12 animate-pulse" />
                <div className="h-5 bg-text-primary/10 rounded-full w-16 animate-pulse" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GalleryPage;
