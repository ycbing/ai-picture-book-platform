import React from "react";
import { cn } from "@/utils/cn";
import { useAppStore } from "@/stores/useAppStore";
import { Button, Avatar, Input } from "@/components/ui";
import { Menu, Search, Bell } from "lucide-react";

export const Header: React.FC = () => {
  const { toggleSidebar, user } = useAppStore();

  return (
    <header
      className={cn(
        "sticky top-0 z-30",
        "bg-cream/80 backdrop-blur-md",
        "border-b border-text-primary/[0.05]",
        "px-6 py-4"
      )}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className={cn(
              "p-2 rounded-kawaii-md",
              "text-text-secondary",
              "hover:bg-candy-pink/10 hover:text-candy-pink",
              "transition-colors duration-150"
            )}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:block w-80">
            <Input
              placeholder="搜索绘本、模板..."
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            className={cn(
              "relative p-2 rounded-kawaii-md",
              "text-text-secondary",
              "hover:bg-candy-pink/10 hover:text-candy-pink",
              "transition-colors duration-150"
            )}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-candy-pink rounded-full" />
          </button>

          {user ? (
            <Avatar
              src={user.avatar}
              fallback={user.name.charAt(0)}
              size="md"
            />
          ) : (
            <Button size="sm">登录</Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
