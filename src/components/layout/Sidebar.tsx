import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { useAppStore } from "@/stores/useAppStore";
import {
  Home,
  PlusCircle,
  BookOpen,
  Compass,
  Settings,
  Sparkles,
} from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "首页" },
  { path: "/create", icon: PlusCircle, label: "创作" },
  { path: "/library", icon: BookOpen, label: "我的绘本" },
  { path: "/explore", icon: Compass, label: "发现" },
];

export const Sidebar: React.FC = () => {
  const { sidebarOpen } = useAppStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen",
        "bg-white border-r border-text-primary/[0.08]",
        "flex flex-col",
        "transition-all duration-300 ease-kawaii-out-soft",
        "z-40",
        sidebarOpen ? "w-60" : "w-20"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-3",
          "px-6 py-6",
          "border-b border-text-primary/[0.08]"
        )}
      >
        <div className="w-10 h-10 rounded-kawaii-md bg-gradient-dream flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <h1 className="font-display font-bold text-lg text-text-primary whitespace-nowrap">
              绘梦工坊
            </h1>
            <p className="text-xs text-text-tertiary whitespace-nowrap">
              AI绘本共创平台
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3",
                    "px-4 py-3",
                    "rounded-kawaii-md",
                    "text-[15px]",
                    "transition-all duration-150 ease-kawaii-out",
                    isActive
                      ? "bg-candy-pink/10 text-candy-pink-dark font-medium"
                      : "text-text-secondary hover:bg-candy-pink/5 hover:text-candy-pink"
                  )
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Settings */}
      <div className="px-3 py-4 border-t border-text-primary/[0.08]">
        <NavLink
          to="/settings"
          className={cn(
            "flex items-center gap-3",
            "px-4 py-3",
            "rounded-kawaii-md",
            "text-[15px] text-text-secondary",
            "transition-all duration-150 ease-kawaii-out",
            "hover:bg-candy-pink/5 hover:text-candy-pink"
          )}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && <span>设置</span>}
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
