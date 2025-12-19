// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 独立页面
import LandingPage from "./pages/LandingPage";
import CreateWorkbench from "./pages/CreateWorkbench";
import GalleryPage from "./pages/GalleryPage";
import PricingPage from "./pages/PricingPage";

// App 内部页面（带侧边栏）
import MainLayout from "./components/layout/MainLayout";
import HomePage from "./pages/HomePage";
import LibraryPage from "./pages/LibraryPage";
import ExplorePage from "./pages/ExplorePage";
import SettingsPage from "./pages/SettingsPage";

// 阅读器页面
import ReaderPage from "./pages/ReaderPage";

// 404 页面
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ========== 公开页面（独立布局）========== */}

        {/* 落地页 - 首次访问 */}
        <Route path="/" element={<LandingPage />} />

        {/* 绘本广场 - 浏览社区作品 */}
        <Route path="/gallery" element={<GalleryPage />} />

        {/* 会员定价 */}
        <Route path="/pricing" element={<PricingPage />} />

        {/* ========== 创作流程（独立布局）========== */}

        {/* 创作工作台 - 4步流程 */}
        <Route path="/create" element={<CreateWorkbench />} />

        {/* 编辑已有绘本 */}
        <Route path="/edit/:bookId" element={<CreateWorkbench />} />

        {/* ========== 阅读器（独立布局）========== */}

        {/* 绘本阅读器 */}
        <Route path="/read/:bookId" element={<ReaderPage />} />

        {/* ========== 用户中心（带侧边栏布局）========== */}

        <Route path="/app" element={<MainLayout />}>
          {/* 首页/仪表盘 */}
          <Route index element={<HomePage />} />

          {/* 我的绘本库 */}
          <Route path="library" element={<LibraryPage />} />

          {/* 发现/探索 */}
          <Route path="explore" element={<ExplorePage />} />

          {/* 设置 */}
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* ========== 404 ========== */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
